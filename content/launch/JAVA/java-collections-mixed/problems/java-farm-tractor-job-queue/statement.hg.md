Ek tractor ke liye class `Dispatcher` likho. Khaali tractor **sabse zyada priority** wala waiting job leta hai; barabar priority mein jo **pehle add hua**.

- `boolean add(String name, int priority)`: waiting job jodo. Usi naam ka job wait kar raha ho to `false`.
- `boolean cancel(String name)`: waiting job hatao. Na ho to `false`.
- `boolean change(String name, int priority)`: waiting job ko nayi priority do. Add order mein uski **jagah wahi** rahti hai. Na ho to `false`.
- `String run()`: agla job lo, done mein daalo aur naam lautaao, ya kuch wait na kare to `null`.
- `List<String> done()`: done jobs ke naam order mein. Program ise **ek baar**, shuru mein, call karta hai; list baad ke jobs dikhaye aur badlaav refuse kare.

Job done ya cancel hone ke baad wahi naam dobara add ho sakta hai.
