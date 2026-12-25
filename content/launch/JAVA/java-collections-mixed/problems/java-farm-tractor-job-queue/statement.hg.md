Ek farm mein ek tractor hai. Kisan jobs daalte hain, har ek ka naam aur priority hoti hai. Tractor free hone par wo waiting job leta hai jiski **priority sabse zyada** ho; barabar priority mein jo **pehle add** hua.

**Class `Dispatcher` likho** jisme ye methods hon:

- `boolean add(String name, int priority)` waiting job jodta hai. Us naam ka job pehle se wait kar raha ho to `false`.
- `boolean cancel(String name)` waiting job hataata hai. Koi na ho to `false`.
- `boolean change(String name, int priority)` waiting job ko nayi priority deta hai. Add hone ke order mein uski **jagah wahi rehti hai**. Koi na ho to `false`.
- `String run()` agla job leta hai, use done mein likhta hai aur naam deta hai, ya kuch wait na kare to `null`.
- `List<String> done()` done jobs ke naam order mein deta hai. Program ise **ek hi baar**, shuru mein call karta hai; list ko baad ke jobs dikhane chahiye aur badlav mana karne chahiye.

Job done ya cancel hone ke baad wahi naam dobara add ho sakta hai.
