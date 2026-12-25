Hostel ki mess teen cheezein bechti hai. Har accept hua order ek **nayi plate** banata hai, apne token number ke saath: 1, 2, 3 aur aage.

| kind | `qty` ke order ka daam | `ghee()` ki ek call |
|---|---|---|
| `roti` | 7 har ek, par har 6th roti free | **har** roti ke liye 2 jodti hai, free wali ke liye bhi |
| `rice` | 30 har ek | har ek ke liye 6 jodti hai |
| `chai` | 12 har ek | allowed nahi |

**Interface `Plate` likho jisme `long price()` aur `boolean ghee()` hon, har kind ki ek class, aur class `Counter` mein `static Plate make(String kind, int qty)`.**

`make` ek nayi plate lautata hai, ya `null` jab mess wo kind nahi bechti. Chai ke liye `ghee()` `false` lautata hai aur kuch nahi badalta; warna charge jodkar `true` lautata hai. Ek plate par ghee kai baar lag sakta hai.

Commands padhne, plates rakhne aur print karne wala program likha hua hai.
