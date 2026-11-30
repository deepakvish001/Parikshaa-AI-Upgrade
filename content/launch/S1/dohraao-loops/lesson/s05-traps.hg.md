**Is hisse ke C++ jaal:**

- **int sum overflow.** Loop ke andar sum ya product tezi se badhta hai. Agar ye lagbhag 2 billion se aage ja sakta hai, to total ke liye `long long` lo.
- **Bade loop me endl.** `endl` har baar output flush karta hai aur program ko bahut dheema kar sakta hai. Uski jagah `"\n"` chhapo.
- **`<` banaam `<=`.** `for (int i = 0; i < n; i++)` aur `for (int i = 1; i <= n; i++)` dono n baar chalte hain. Inhe milaana (`i = 0` ke saath `<=`) n + 1 baar chalata hai.

**Is hisse ke Java jaal:**

- Bade input ke liye **Scanner dheema hai**. Hamare templates ka `In` reader use karo.
- **Loop me `String +=`** har baar poori string copy karta hai. Output `StringBuilder` me banao aur ek baar chhapo.
- **int sum overflow** C++ ki tarah hi hota hai. Bade totals ke liye `long` lo.
