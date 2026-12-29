Guwahati ki ek food delivery apne complaint sorter ka version 2 test kar rahi hai. Product head Dipankar likhta hai, "Unsafe food: 100 percent!" Tum dekhte ho: teen complaints, teeno sahi. Kharab khaane ki complaint kam aati hai, aur har test complaint ko logon ko haath se padhkar label karna padta hai. Tay hua hai ki har kind `need` complaints par judge hogi. Tum Dipankar ko har kind ke liye batana chahte ho ki result **abhi se pakka** hai ya nahi, aur nahi to kitna labelling aur kaam ka hai.

**`settle(kinds, need, floor)` likho.** `kinds` har kind ko `[right, of]` se jodta hai: ab tak `of` complaints label hui aur naye version ne unme se `right` sahi ki. Kind paas hai agar ant mein **kam se kam** `floor` percent sahi hon, exact, bina rounding ke. Ant `need` complaints par aata hai; jis kind ke paas pehle se zyada hain, wo unhi par judge hoti hai.

Har kind ke liye `[verdict, more]` return karo:

- `"passes"` agar wo tab bhi paas ho jab baaki saari complaints galat niklein;
- `"fails"` agar wo tab bhi paas na ho jab baaki saari sahi niklein;
- `"cannot say"` warna.

Pehle do ke liye `more` 0 hai. `"cannot say"` ke liye wo aur complaints ki **sabse chhoti** ginti hai jiske baad verdict pakka ho sakta hai, tumhare liye sabse achhe case mein: ya to lagataar kaafi sahi, ya lagataar kaafi galat.
