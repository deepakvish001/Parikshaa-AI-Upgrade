**Log cleaner ko chunne, hatane aur report karne mein baanto**, taaki dry run wahi kaam ho, bas remover doosra ho.

Starter ka `LogCleaner.run` sab kuch ek loop mein karta hai. Wo `keep` ko nahi dekhta, files galat kram mein leta hai aur uska koi dry run nahi.

`LogFile` (`name`, `kb`, `age` dinon mein) aur interface `Remover` diye hue hain. Uska method `remove(file)` `true` deta hai jab file hat gayi, aur `false` jab hat nahi saki.

- `LogChooser(days, keep)` mein `choose(files)` hai. Wo hatane wali files ki nayi list deta hai, **sabse purani pehle, barabar age par naam ke alphabetical kram mein**. File tab chuni jaati hai jab uski `age` kam se kam `days` ho. Par poori list ki is kram mein aakhri `keep` files (sabse nayi) kabhi nahi chuni jaati, age kuch bhi ho. Jo list di gayi thi wo waisi hi rehti hai.
- `DryRemover()` ek `Remover` hai jo kuch nahi chhoota aur hamesha `true` deta hai.
- `LogCleaner(chooser)` mein `run(files, remover)` hai. Wo har chuni file remover ko ek baar deta hai, chune hue kram mein, aur sirf isi run ki `CleanReport` deta hai. Jo file nahi hatti wo baaki ko nahi rokti.
- `CleanReport` mein `text()` hai, jaise `removed 2 freed 130 failed a b`: kitni files hati, unke `kb` ka jod, aur jo naam fail hue, jis kram mein try kiye, ya `-`. Report kaise banti aur bharti hai ye tum tay karo.

`run` kabhi nahi poochta ki ye dry run hai ya nahi. Program ka `DiskRemover` har call likhta hai, aur wahi cleaner dry aur asli dono run karta hai. Dry run ko locked files ka kuch pata nahi.
