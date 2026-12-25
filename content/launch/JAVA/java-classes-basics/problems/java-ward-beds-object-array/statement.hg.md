Hospital mein do chhote wards hain. Ward ke beds `1` se number hote hain, aur har bed khaali hota hai ya usme ek patient.

**Classes `Bed` aur `Ward` likho.** `Ward` mein `Bed` objects ka array hota hai.

- `Ward(int n)`: `n` khaali beds.
- `int admit(String name)`: sabse chhote number wala khaali bed deta hai aur wo number return karta hai. `-1` agar naam pehle se is ward mein hai ya koi bed khaali nahi.
- `int discharge(String name)`: us patient ka bed khaali karke uska number return karta hai, ya `-1` agar naam is ward mein nahi.
- `public String toString()`: saare beds order mein, `number:name` ya khaali ho to `number:-`, single space se alag.

Ek hi naam dono wards mein ho sakta hai. `main` likha hua hai.
