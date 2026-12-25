Ek hostel mess ki list mein `n` students hain. Har ek ka ek plan hai aur usne is mahine kuch meals khaaye. Ek meal `rate` rupaye ka hai.

**Interface `MessPlan` likho**, in teen methods ke saath:

- `int meals()` ki koi body nahi hai.
- `default int bill(int rate)` har meal ka paisa leta hai, par kabhi `10` se kam meals ka nahi.
- `static int total(MessPlan[] plans, int rate)` sab plans ke bills ka jod lautaata hai.

Classes likhi hui hain. `Regular` aapka `bill` use karta hai. `Scholar` ka apna `bill` hai: `meals * rate` ka aadha, neeche round karke, bina kisi minimum ke. Program har bill aur phir `MessPlan.total(plans, rate)` print karta hai.
