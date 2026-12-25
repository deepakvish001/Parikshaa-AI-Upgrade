Sports day par school ek chhote board par race ke times dikhata hai. Board mein jagah kam hai, isliye lambe naam **kaat** diye jaate hain, aur har time **point ke baad do digits** ke saath dikhta hai.

**Function `print_runner(const char *name, int cut, double seconds)` likho.** Ye `[name][time]` ke roop mein ek line print karta hai:

- naam: sirf uske **pehle `cut` letters** (naam chhota ho to poora), **8 characters chaude** column mein, **left mein chipka**;
- time: **point ke baad 2 digits** tak round kiya hua, **7 characters chaude** column mein, **right mein chipka**. Jis time ko 7 se zyada characters chahiye wo poora print hota hai.

`Harshita`, `cut` 4 aur `12.5` ke liye line `[Hars    ][  12.50]` hai. Program input padhta hai aur har runner ke liye tumhara function call karta hai.
