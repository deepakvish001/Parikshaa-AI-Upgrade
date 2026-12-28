## Samasya

**Ek doosre par chadhe gaadi masks aur class map ko bina overlap wale ek map mein jodo, phir naapo ki uske tukde asli tukdon se kitne milte hain.**

```text
Input              Output
1                  4 0 1 2 3
3 6 3 3 4 2 50 3   1 1 1 2 2 4
0.9 0.8 0.7        1 1 1 2 2 4
0 1 0              3 3 3 3 4 4
111000             0.833333 0.800000 0.800000 -1.000000 0.811111
111000
000000
001110
001110
000000
000000
011100
001000
2 2 2 2 2 3
2 2 2 2 2 3
2 2 2 2 3 3
0 1 2
1 1 1 2 2 0
1 1 2 2 2 0
3 3 3 3 3 0
```

Car, bus aur sadak 5/6, 4/5 aur 4/5 se match karte hain. Ghaas ka tukda zyadatar void par hai, isliye uski class chhoot jaati hai, aur teeno ka mean 0.811111 hai.

## Samasya samjho

- `keep` khaali pixels ko poore mask se milata hai, map se nahi.
- Stuff ka sabse chhota area sirf wo pixels ginta hai jo kisi gaadi ne nahi liye.
- Void do baar madad karta hai: wo union se bahar hai, aur jo tukde zyadatar us par hain unhe maaf karta hai.

> **Note:** Match ke liye sabse achha saathi dhoondna nahi padta. Ek map ke tukde ek doosre par nahi chadhte, isliye aadhe se zyada IoU sirf ek saathi ke saath ho sakta hai.

## Hal tak pahuncho

### Example 1: ek car, do baar dekhi gayi

Score 0.9 aur 0.6 ke masks ek row ke pixels 1 se 4 aur 2 se 5 dhakte hain, `keep` 50 hai. Pehla paint hota hai. Doosre ka sirf pixel 5 khaali hai, 4 mein se 1, isliye wo chhoot jaata hai. Asli mein 1 se 5 par ek car ho to IoU 4/5 hai, koi galat tukda nahi: quality 0.8.

**Kyun ye example?** Overlap rule ke bina ek pixel ki doosri car ban jaati, aur quality 0.8 / 1.5 = 0.53 tak gir jaati.

### Brute force

Har paint kiye tukde ko har asli tukde se pixel dar pixel milao. 60 tukde aur 200 asli hon to poora map hazaaron baar padha jaata hai.

### Optimal

Kram se paint karo; map ke zeros hi khaali pixels hain. Score ke liye har pixel ke dono numbers ko ek number banao aur ek hi pass mein gino. Jo table milti hai uske cells mein common hisse hain, sums mein areas aur pehle column mein void, isliye saare union jod ghata kar nikalte hain.

## Code likho

Input padho, `merge_map` ko call karo, uska result `map_quality` ko do, aur dono jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(N * H * W + M * S) hai, jahan M paint kiye tukdon ki ginti hai, aur extra space O(H * W + M * S) hai.

Aam galti: Union mein poora paint kiya area lena. Tab void mein jaane wale tukde ko un pixels ki saza milti hai jinhe kisi ne label nahi kiya.

**Number pairs ki ek table do maps ke har sawaal ka jawab deti hai.**
