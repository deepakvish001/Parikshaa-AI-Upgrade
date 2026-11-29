Pune ke Sunrise Hostel me `n` lockers ki ek line hai. Lockers ke number `0` se `n - 1` tak hain, darwaze se shuru karke. Warden har student ki kuch pocket money ek locker me rakhta hai, rupees me.

Hostel me ek naya keypad laga hai. Student ek locker number `k` type karta hai, aur screen us locker ke paise dikhati hai. Par students type karte waqt galti karte hain. Kabhi wo **negative number** type kar dete hain, aur kabhi aisa number jo **bahut bada** hai. Us number ka koi locker hai hi nahi, aur screen crash nahi honi chahiye.

**Har type kiye gaye locker number ke liye us locker ke paise print karo, ya agar wo locker hai hi nahi to `INVALID` print karo.**

Tumhe locker ke kram me `n` amounts milte hain, phir `q` locker numbers. Amounts ko ek array me rakho aur ek function likho:

- `isValidIndex(a, k)` true lautata hai agar `k` array `a` ke kisi asli box ka index hai, aur false agar nahi hai.

Program `a[k]` tabhi print karta hai jab tumhara function haan kahe. Kisi locker me 0 rupees ho sakte hain: tab `0` print karo, kyunki locker maujood hai. Ek hi locker number ek se zyada baar type ho sakta hai.
