## Samasya

**Film dar film tay karo ki uska waada abhi bhi ho sakta hai ya nahi, aur jinka ho sakta hai unhe roz ki lines baanto.**

```text
Input
1
{"limits": [500, 500, 0, 800], "films": [{"name": "Kaveri", "lines": 700, "ready": 0, "due": 1}, {"name": "Nila", "lines": 900, "ready": 1, "due": 3}, {"name": "Puyal", "lines": 400, "ready": 3, "due": 3}]}

Output
{"days": [{"Kaveri": 500}, {"Kaveri": 200, "Nila": 300}, {}, {"Nila": 600}], "refused": ["Puyal"]}
```

Sample 2 mein `Mazhai` accept hoti hai, halanki din 0 aur 1 bhare lagte the: `Kaveri` ki 700 lines baad mein ja sakti hain.

## Samasya samjho

- Film accept karna saare plans ka sawaal hai, sirf abhi wale plan ka nahi.
- Film sirf `ready` se `due` tak ke din use kar sakti hai.
- Mana karne se kaam khatam nahi hota; agli film unhi accept hui filmon ke saath poochhi jaati hai.

> **Note:** Ms. Revathi poochhengi ki mana ki hui film ko rakhne ke liye kya chahiye. Jawab ek line ka kaam hai: limit badhao aur function dobara call karo.

## Hal tak pahuncho

### Example 1: limits 2, 2 aur 2 lines ki do filmein, ek din 1 par due aur ek din 0 par

Pehli film akeli din 0 ko jaati. Doosri din 0 par due hai. Sabse paas ke due ke saath dobara chalao: doosri film din 0 leti hai, pehli din 1 par khisakti hai. Dono time par. Pehle plan mein din 0 par kuch khaali nahi tha, phir bhi jawab haan hai.

**Kyun ye example?** Ye sabse chhota case hai jisme kisi film ko khisakna padta hai.

### Brute force

Dinon ke har lagataar hisse ke liye un filmon ko jodo jo poori usi mein honi chahiye, aur wahan ki limits se milao. Koi hissa zyada bhara nahi to plan maujood hai. Isme plan banana hi nahi padta, par 40 dinon mein har film ke liye 820 hisse dekhne padte hain.

### Optimal

Accept hui filmon aur nayi film ke liye din chalao. Har din sabse paas ke due ko pehle milta hai. Isse behtar kuch nahi ho sakta: do tukdon ko aise badalna ki zyada urgent pehle jaaye, kisi ko late nahi karta. Agar koi film apne `due` ke baad adhoori hai, to nayi ko mana karo. Warna isi run ko plan rakho.

## Code likho

Input padho, `plan_films` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(f² · d) for f films and d days hai aur extra space O(f + d) hai.

Aam galti: Abhi ke plan mein khaali lines dhoondna. Isse pehle ki filmein wahin atki rehti hain jahan wo sanyog se khadi hain.

**Waade ko sabse urgent order se parkho, aur plan ko announce hone tak khul kar khisakne do.**
