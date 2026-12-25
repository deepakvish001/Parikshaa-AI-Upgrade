Hostel mess dhuli hui plates ek rack mein rakhta hai. Nayi plate **top** par jaati hai, aur student bhi top se hi plate uthata hai. Rack mein zyada se zyada `cap` plates aati hain.

**Rack ke chaar functions likho.** Type diya hua hai:

`typedef struct { int item[101]; int cap; int size; } Rack;`

`item[0]` sabse neeche ki plate hai aur `size` abhi ki plates ki ginti.

- `void rack_init(Rack *r, int cap)` ek khaali rack banata hai jisme `cap` plates aati hain.
- `int rack_push(Rack *r, int plate)` `plate` ko top par rakhta hai aur `1` return karta hai. Rack full ho to kuch nahi badalta aur `0` return karta hai.
- `int rack_pop(Rack *r, int *plate)` top plate hataata hai, uska number `*plate` mein rakhta hai aur `1` return karta hai. Rack khaali ho to `0` return karta hai.
- `int rack_peek(const Rack *r, int *plate)` top ka number `*plate` mein rakhta hai aur `1` return karta hai, par kuch hataata nahi. Rack khaali ho to `0` return karta hai.

Sab kuch struct ke andar rakho: koi global variable nahi. Ant mein program rack ki copy banata hai aur sirf copy ko khaali karta hai, isliye pehla rack waisa hi rehna chahiye. `main` likha hua hai.
