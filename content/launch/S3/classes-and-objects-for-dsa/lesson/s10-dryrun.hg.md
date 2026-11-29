Ye chapter ki shuruaat wala bug hai, kadam-kadam dekha hua. Program ek point a = (1, 2), ek **copy** c aur ek **alias** r banata hai, phir c aur r badalta hai aur har baar print karta hai ki a kaisa dikhta hai.

Ye 2 bhashayein ise alag likhti hain, aur wahi farq poora sabak hai:

| | C++ | Java |
|---|---|---|
| Copy | `Point c = a;` | `Point c = new Point(a.x, a.y);` |
| Alias (2nd naam, wahi object) | `Point& r = a;` | `Point r = a;` |

Java wali row phir padho. Java me jo line copy jaisi dikhti hai, `Point r = a;`, wahi alias hai. Java kabhi object copy nahi karta jab tak tum naya na banao.

c badalne se a par asar nahi hota, kyunki c ke apne x aur y hain. r badalne se a badalta hai, kyunki r aur a 1 object ke 2 naam hain. Aakhri line a = (99, 2) aur c = (50, 2) dikhati hai.

Dimaag me chala kar dekho: agar program phir C++ me `c = a;` karke `c.y = 7` set kare, to `a.y` kya hoga? Ab bhi 2. Java me `c = a; c.y = 7;` se `a.y` 7 ho jaayega.
