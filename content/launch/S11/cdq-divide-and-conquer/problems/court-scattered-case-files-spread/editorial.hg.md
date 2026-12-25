## Samasya

**Case numbers badalte hain; l..r ke andar har case ki aakhri jagah minus pehli jagah ka jod nikaalo.**

```text
Input       Output
5 5         6
7 4 7 4 7   6
2 1 5       2
1 3 4
2 1 5
1 5 4
2 3 5
```

Pehle sawaal me case 7 jagah 1 se 5 tak aur case 4 jagah 2 se 4 tak hai, to 4 + 2 = 6.

## Samasya samjho

- Sirf hisse ke andar ki jagahein ginti hain.
- Badlaav ek jagah ka hota hai; koi file hilti nahi.
- Case numbers bade hain, to map me rakho ya compress karo.

> **Note:** Badlaavon ke beech case ki pehli aur aakhri jagah sambhalna mushkil hai. Padosiyon ke gaps aasaan hain.

## Hal tak pahuncho

### Example 1: teen files wala ek case

Jagah 2, 5 aur 9 wale case ke gaps 3 aur 4 hain. 1 se 9 ke hisse me jod 7 hai. 3 se 9 me sirf 5 se 9 wala gap andar hai, to 4, jo 9 minus 5 hai.

**Kyun ye example?** Hissa case ko beech se kaat-ta hai, phir bhi gaps theek aakhri minus pehli dete hain.

### Brute force

Har sawaal par hisse me chalo. 30000 jagah aur entries me ye hash map ke saath sainkdon million steps hain, bahut slow.

### Optimal

Spread case ki padosi files ke gaps ka jod hai, to total un saare padosi pairs ke `v − u` ka jod hai jinme `l ≤ u` aur `v ≤ r`. Har case ki jagahein sorted rakho. Ek badlaav teen tak gaps hatata hai aur teen tak jodta hai. Unhe sawaalon wali timeline par positive ya negative weight wale points maano. Timeline par divide and conquer karo: left half ke gaps aur right half ke sawaalon ke liye unhe bade `u` se chhote ke kram me dekho aur `v` par Fenwick tree rakho. `u` se sirf ek baar sort karo aur time se todte waqt wahi kram rakho.

## Code likho

Input padho, `spreadTotals` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:court-scattered-case-files-spr-run]]

Time complexity O((n + q) log (n + q) log n) hai aur extra space O(n + q) hai.

Aam galti: file ke case chhodne par do padosiyon ko jodne wala gap bhoolna, ya aane par tootne wala gap bhoolna.

**Aakhri minus pehli sambhalna mushkil ho to padosi gaps jodo.**
