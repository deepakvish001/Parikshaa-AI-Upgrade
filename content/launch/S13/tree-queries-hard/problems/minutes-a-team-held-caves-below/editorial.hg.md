## Samasya

**Jodo ki ek team ke paas neeche wale hisse ki caves kitni der rahi, jabki raaste haath badalte hain.**

```text
Input       Output
5 5         20
1 1 2 2     16
1 0 4 3 1   8
2 5 1 1
1 6 5 2 2
2 10 2 1
2 10 1 2
```

Team 1 ke paas 4 caves 5 minutes: 20. Cave 2 ke neeche uske paas cave 2 minute 6 tak aur cave 4 minute 10 tak rahi: 16. Team 2 ke paas caves 5 aur 2 minute 6 se 10 tak hain: 8.

## Samasya samjho

- Alag alag waqt ke minutes judte hain.
- Apni hi cave phir se lene se team ke liye kuch nahi badalta.
- Ek hi minute ki lines diye gaye kram me hoti hain.

> **Note:** Jawab 6·10^13 tak jaate hain, to 32 bits kaafi nahi.

## Hal tak pahuncho

### Example 1: paanch caves ki line

Team 1 minute 0 par caves 1 se 5 leti hai. Team 2 minute 4 par 2 aur 3 leti hai. Team 1 ki list: 0 par 1..5 mili, 4 par 2..3 gayi. Minute 10 par paanchon caves ke 10 hain, aur caves 2 aur 3 ke 10 - 4 = 6 ghatte hain. Yaani 50 - 12 = 38.

**Kyun ye example?** Kate hue tukde ke bache hisse ki koi khabar nahi likhni padti; wo bas rehta hai.

### Brute force

Har cave ka owner rakho aur ek ek karke badlo: 60000 caves ke 30000 takeovers 1.8 billion steps hain, kisi bhi sawaal ke jawab se pehle.

### Optimal

Heavy chain par ek owner wale tukde rakho. Takeover zyada se zyada do tukde kaatta hai, jinhe dhakta hai unhe hatata hai aur ek banata hai. Har tukda ek hi baar hatta hai, to saari khabrein milakar O(q log n) hain. Har team ko apni list do. Ek waqt par ek team dekho: minute `s` par jeet places ki range me `t - s` jodti hai, haar `t - s` ghatati hai. Rates ka sum aur `rate * s` ka sum Fenwick trees me rakho, range add aur range sum ke saath. Neeche wala hissa places ki ek range hai.

## Code likho

Input padho, `caveMinutes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:minutes-a-team-held-caves-belo-run]]

Time complexity O(n + q · log² n) hai aur extra space O(n + q · log n) hai.

Aam galti: jo caves team ke paas pehle se hain, unke liye pehle ki haar likhe bina nayi jeet likhna.

**Jab overwrite ginne me sasta ho, to badlaav likh lo aur poochhne wale ke hisaab se lagao.**
