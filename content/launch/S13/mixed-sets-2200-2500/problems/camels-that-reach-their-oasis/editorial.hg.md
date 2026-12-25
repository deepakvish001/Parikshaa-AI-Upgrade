## Samasya

**Har caravan ke kitne oont jaayein ye chuno, taaki har oasis par paani kaafi ho aur total sabse bada ho.**

```text
Input     Output
4 4       6
1 2 2
3 4 3 2
3 1 3
4 2 2
2 2 1
1 1 2
```

Oasis 3 aur 4 par paani kaafi hai. Oasis 2 par 4 jagah ke liye 6 oont hain. Oasis 3 wale caravan ko oasis 1 par bhi paani chahiye, to wo 2 oont chhodta hai. Phir oasis 1 par 1 + 2 = 3 oont aate hain, jo fit hai. 6 oont jaate hain.

## Samasya samjho

- Trip oasis 1 ke raaste ka ek tukda hai, dono sire shaamil.
- `c_v` sab caravans ke oonton par ek saath limit hai.
- Caravan ko kisi bhi size tak kaata ja sakta hai, 0 tak bhi.

> **Note:** Samay se fark nahi padta, sirf har oasis ke jod se.

## Hal tak pahuncho

### Example 1: door ya lamba

5 oases ki line, oasis 4 me 2 ka paani, baaki me 9 ka. Caravan A 5 se 4 tak 2 oont ke saath, B 4 se 1 tak 2 oont ke saath. Oasis 4 par 4 oont hain. B ko aage bhi jaana hai, to B ghar rehta hai aur 2 oont jaate hain.

**Kyun ye example?** Dono groups barabar hain, to sirf aage ka raasta faisla karta hai.

### Brute force

Saare sizes try karna matlab (g + 1)^m choices. 30000 caravans ke saath ye kabhi khatam nahi hota.

### Optimal

Aakhri oasis se oasis 1 tak chalo. Oasis v par pichhli saari limits pehle se theek hain. Yahan ka har caravan rukne tak wahi raasta leta hai. Agar koi best plan aage jaane wala oont rakhta hai aur pehle rukne wala hatata hai, to unhe badal do: aage har oasis par utne hi ya kam oont honge. Isliye hamesha sabse aage rukne wale se hatao. Branch ke caravans ko stop ki depth ke heap me rakho, aur chhota heap bade me daalo. Jo ruk chuke wo sabse neeche hain aur chhue nahi jaate.

## Code likho

Input padho, `mostCamels` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:camels-that-reach-their-oasis-run]]

Time complexity O(n + m log^2 m) hai aur extra space O(n + m) hai.

Aam galti: poore trips ki tulna karna. Jo raasta ho chuka uska aur koi kharcha nahi.

**Jab sab choices aage ka raasta share karein, to use chhodo jise sabse zyada raasta chahiye.**
