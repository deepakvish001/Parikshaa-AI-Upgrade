Chalo N = 24 ke liye smallest-prime-factor table bharein, aur phir usse 24 ko factorize karein. `spf[x] = 0` ka matlab hai koi prime abhi x tak nahi pahuncha. Bahar ka loop `p * p <= 24` tak chalta hai, to p = 2, 3 aur 4; p = 5 par 5 · 5 = 25 > 24 aur wo ruk jaata hai.

| step | kya hota hai | kaun se cells badalte hain |
|---|---|---|
| p = 2 | 2 tak koi nahi pahuncha, to wo prime hai. 2 · 2 = 4 se shuru | 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24 ko 2 milta hai |
| p = 3 | 3 tak koi nahi pahuncha, prime. 3 · 3 = 9 se shuru: 9, 12, 15, 18, 21, 24 | sirf 9, 15 aur 21 ko 3 milta hai; 12, 18 aur 24 me pehle se 2 hai |
| p = 4 | `spf[4]` = 2, 0 nahi, to 4 prime nahi hai | kuch nahi |
| fill | har x jo abhi bhi 0 par hai prime hai aur khud ko leta hai | 2, 3, 5, 7, 11, 13, 17, 19, 23 |
| 24 | `spf[24]` = 2 | 24 / 2 = 12 |
| 12 | `spf[12]` = 2 | 12 / 2 = 6 |
| 6 | `spf[6]` = 2 | 6 / 2 = 3 |
| 3 | `spf[3]` = 3 | 3 / 3 = 1, ho gaya: 24 = 2 · 2 · 2 · 3 = 2^3 · 3 |

Table me 3 cheezein dekho:

- **`if (spf[j] == 0)` test hi ise "smallest" banata hai.** p = 3, 12, 18 aur 24 par jaata hai par unhe chhod deta hai, kyunki 2 wahan pehle pahunch gaya. Test ke bina `spf[24]` aakhir me 3 hota, us tak pahunchne walon me sabse bada prime factor, aur 24 ki walk 24, 8 jaati, phir `spf[8]` chahiye hota, aur factors ulte-seedhe order me chhapte.
- **p = 4 koi kaam nahi karta.** Wo pehle se marked hai, to prime nahi hai. 4 ka har multiple 2 ka multiple hai aur p = 2 par sambhal liya gaya.
- **Walk chhoti hai.** 24 ko 4 divisions chahiye, har prime factor ke liye 1, repeats ke saath gine. 24 tak kisi number ko 4 se zyada nahi chahiye, kyunki 2^5 = 32 > 24.

Dry-run program p ki har value ki 1 line, fill ki 1 line, har division ki 1 line aur aakhir me factorization print karta hai. Player me cells `spf[0]` se `spf[24]` hain; jab tak cell 0 hai wo `-` dikhata hai. Chamakta cell step ka p hai, ya wo x jo divide ho raha hai. Play dabane se pehle upar ke table ka aakhri column dhak do aur batao kaun se cells badlenge.
