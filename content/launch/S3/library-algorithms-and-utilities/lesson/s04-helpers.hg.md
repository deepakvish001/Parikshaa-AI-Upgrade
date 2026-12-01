Inme se har helper 1 pass karta hai, O(n):

| C++ | Kya karta hai |
|---|---|
| `accumulate(b, e, init)` | init plus har element |
| `count(b, e, x)`, `count_if(b, e, pred)` | kitne x ke barabar, ya kitne `pred` ko true karte hain |
| `min_element`, `max_element` | sabse chhote ya bade ka iterator, barabari me **pehla** |
| `fill(b, e, x)` | har element ko x bana do |
| `iota(b, e, start)` | start, start + 1, start + 2, aise hi aage likho |
| `reverse(b, e)` | wahin ulta karo |
| `unique(b, e)` | barabar **padosiyon** ki har line ko 1 copy me dabao; naya end lautao |
| `partial_sum(b, e, out)` | out[i] = a[0] + ... + a[i] |

**`accumulate` ka jaal.** Total ka type `init` ka type hota hai. `0` ke saath, jo `int` hai, 1000000000 ki 3 values ko 3000000000 dena chahiye, jo `INT_MAX` = 2147483647 se upar hai. C++ me ye overflow undefined behaviour hai; GCC par aksar −1294967296 dikhta hai. Java ka `int` chupchaap usi −1294967296 par ghoom jaata hai. C++ me `0LL` likho aur Java me `long` total rakho. `double` values ke liye `0.0` likho, `0` nahi.

**`unique` ka jaal.** `unique` sirf wo barabar values hataata hai jo **ek doosre ke bagal me** hon, aur container chhota nahi karta; ye naya end lautata hai. Idiom hai `sort`, phir `v.erase(unique(v.begin(), v.end()), v.end())`. Sort ke bina [4 1 6 1 6 3] me koi barabar padosi nahi, to saari 6 values rehti hain.

**Hal kiya udaharan 2: chhote arrays par helpers.** [4 1 6 1 6 3] par `min_element` index 1 deta hai, 3 nahi, aur `max_element` index 2, 4 nahi. Java me loop ka strict `<` ya `>` pehle wale ko rakhta hai.
