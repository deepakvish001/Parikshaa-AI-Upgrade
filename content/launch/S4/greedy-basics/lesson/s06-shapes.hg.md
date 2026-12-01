Is stage ke zyaadatar greedy solutions **ek sort, phir 1 pass** hain. Asli sawaal ye hai ki kis cheez se sort karein aur pass me kya karein. Kuch shapes baar baar aate hain.

**1. Us key se sort karo jo future ko sabse kam nuksaan kare, phir order me lo.** Sabse sasta item pehle (budget me sabse zyada items), earliest finish first (sabse zyada talks), shortest job first (sabse kam total waiting). Poochho: kaunsi choice baaki ke liye sabse zyada jagah chhodti hai? Aksar wahi key hoti hai.

**2. Sort karo, phir pair banao.** Jab items pairs me jaate hain, to sorting tay karti hai ki kaun kiske saath jaayega.

- **Padosi.** Ratings `41 77 35 90 62 58 83 49` wale 8 badminton players 4 doubles teams banate hain, aur team utni hi mazboot hai jitna uska kamzor player. **Team strengths ka jod maximum karo.** Sorted: `35 41 49 58 62 77 83 90`. Padosiyon ko pair karo: 35 + 49 + 62 + 83 = 229. Lalchaane wala idea, sabse mazboot ke saath sabse kamzor, 35 + 41 + 49 + 58 = 183 deta hai. Padosi kyun? Maan lo a ≤ b 2 sabse kamzor players hain. Agar a kisi x ke saath khele aur b kisi y ke saath, to x aur y kam se kam b hain, aur ye 2 teams a + b jodti hain. Partners ko (a, b) aur (x, y) me swap karo: ab wo a + min(x, y) jodti hain, jo kam se kam a + b hai. To 2 sabse kamzor players ek saath hone chahiye, aur baaki wahi problem hai.
- **Kinaare.** Jab goal **sabse bade** pair sum ko chhota rakhna ho, to ulta karo: sabse halke ko sabse bhaari ke saath rakho. Hands-on task yahi shape hai.
- **2 sorted lists, order me milaao.** 6 students ek hostel corridor me positions `14 3 27 9 20 31` par khade hain, aur 6 khaali beds `25 6 12 30 2 18` par hain. Har student 1 bed tak chalta hai. **Kul chalna minimum karo.** Dono ko sort karo aur i-th student ko i-th bed se milaao: 1 + 3 + 2 + 2 + 2 + 1 = 11, saare 720 matchings me best. Exchange: agar 2 matches cross karein, baayen wala student daayen jaaye aur daayen wala baayen, to unhe uncross karne se doori kabhi nahi badhti.

**3. Sort karo, phir 1 chalti value ke saath sweep.** Activity selection `lastEnd` rakhta hai. Doosre problems ab tak pahunchi sabse door ki jagah, ek chalta balance, ya tank ka fuel rakhte hain. Ye value past ke baare me greedy ko jo kuch jaanna hai sab samet leti hai, to pass O(n) hai.

**4. Ek nikaali gayi key se sort.** Kabhi key koi field nahi balki 2 fields ka difference ya ratio hoti hai. Stage S5 ise uthata hai, us greedy ke saath jise heap chahiye.

Hal kiya udaharan 4 pehle 2 pairing shapes ko brute force se check karta hai: 8 players ko pairs me baantne ke saare 105 tareeke, aur students ko beds dene ke saare 720 tareeke.
