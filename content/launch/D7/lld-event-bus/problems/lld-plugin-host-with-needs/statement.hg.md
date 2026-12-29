**`PluginHost` class likho**, jo plug-in ko uski zaroorat wale plug-ins ke baad hi chalata hai, ulte kram mein rokta hai, aur kisi ka start fail ho to aage badhta hai.

Interface `Plugin` diya hua hai. `name()` aur `needs()` (naamon ki list) hamesha wahi jawab dete hain. `start()` `false` return karta hai jab start fail hua. `stop()` kuch return nahi karta.

- `add(plugin)` plug-in leta hai, jo shuru mein `off` hai. Naam pehle se ho to `false` return hota hai aur kuch nahi badalta. Zaroorat wale plug-in baad mein aa sakte hain, ya kabhi nahi.
- `startAll()` add hone ke kram mein plug-ins par jaata hai aur jo nahi chal raha use upar laata hai. Plug-in ko upar laane ke liye pehle uski zarooraton ko upar lao, `needs()` ke kram mein, **sab ko, chahe koi ek upar na aaya ho**. Phir:
  - agar wo sab chal rahe hain, to `start()` call karo: plug-in `running` ya `failed` hai;
  - warna wo `blocked` hai, aur `start()` call nahi hota. Yahi tab bhi hai jab zaroorat wala plug-in kisi ne add nahi kiya, aur jab plug-ins gol ghere mein ek doosre ko maangte hain, ya khud ko.

  Ek `startAll()` kisi plug-in ka `start()` zyada se zyada ek baar call karta hai. Agla `startAll()` `failed` aur `blocked` walon ko phir try karta hai. Wo return karta hai ki usne kaun kaun start kiye, kram se.
- `stop(name)` us plug-in ko aur har chalte hue ko rokta hai jise uski zaroorat hai, seedhe ya doosron ke zariye. Jo aakhir mein start hua wo pehle rukta hai. Naam rukne ke kram mein return hote hain; plug-in chal nahi raha to list khaali hai.
- `stopAll()` saare chalte hue rokta hai, aakhir mein start hue pehle, aur naam usi kram mein return karta hai.
- `state(name)` `off`, `running`, `failed`, `blocked` return karta hai, ya `unknown` us naam par jo kabhi add nahi hua. Ruka hua plug-in `off` hai; rokne se kisi aur ki state nahi badalti.
- `running()` chalte hue plug-ins ke naam start hone ke kram mein deta hai. Caller list badal sakta hai; host par asar nahi padna chahiye.

Python mein methods `start_all` aur `stop_all` hain.
