Nested objects mein rakhe practice plan (sire par numbers) ke liye **do functions likho**. Har edit se ek **naya version** banta hai, aur har purana version bilkul waisa hi rehna chahiye. Naye version ko har wo object **dobara use** karna hai (wahi object, copy nahi) jise edit nahi chhoota. `path` keys ka array hai.

- `withValue(plan, path, value)` aisa plan lautata hai jisme `path` ke aakhir wali key mein number `value` ho. Raaste mein jo keys nahi hain wo naye objects ban jaati hain.
- `without(plan, path)` aisa plan lautata hai jisme `path` ke aakhir wali key hata di gayi ho. Khaali hue objects rehte hain.

Request kuch nahi badalti agar key mein pehle se wahi number hai, ya hatane wali key hai hi nahi, ya raaste ka koi step number hai. Tab **`plan` ko hi return karo**.

Functions ke aas paas ka program likha hua hai. Wo saare versions rakhta hai aur har naye version ke wo objects ginta hai jo uske purane version mein nahi the.
