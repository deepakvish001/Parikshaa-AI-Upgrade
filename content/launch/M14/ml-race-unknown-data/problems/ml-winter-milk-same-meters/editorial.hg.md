## Samasya

**Bina labels ke naye mausam mein kismon ke hisse nikaalo, aur unse har naye can ki kism batao.**

```text
Input              Output
1 60 20            0.479534 0.520466
11 1 2 2 30 10     2 2 1 2 2 1 1 1 2 1
75.181 441.401 1
73.610 426.524 2
76.068 435.235 1
74.626 436.187 2
77.859 423.366 1
74.583 459.458 2
77.034 417.012 1
73.906 454.441 2
77.362 414.042 1
72.496 441.743 2
78.556 398.957 1
72.836 432.588 2
76.156 436.257 1
72.680 431.816 2
76.194 420.092 1
70.000 430.565 2
77.240 428.499 1
76.423 404.221 1
77.311 429.994 1
77.654 427.999 1
77.952 437.203 1
72.516 440.224 2
77.901 421.156 1
74.705 456.283 2
77.990 427.559 1
74.836 459.084 2
78.794 400.602 1
74.149 443.722 2
77.209 429.849 1
74.267 418.711 2
72.091 432.623
72.672 453.261
78.770 416.245
74.423 425.930
74.597 446.558
76.654 423.022
75.856 420.497
77.236 454.017
73.711 430.372
76.491 415.018
```

Is chhote case mein dono kismein ek doosre par kam chadhi hain, isliye zyadatar can saaf hain aur hisse unhi se nikal aate hain.

## Samasya samjho

- Jo nahi badalta wo hai ki kism kaisi dikhti hai; jo badalta hai wo hai ki kitni baar aati hai.
- Dono jawab jaanche jaate hain: cans ki kismein aur hisse.
- Hisse khud naye cans ke beech ke hain.

> **Note:** Apne jawab ginne se hisse nahi milte. Ek kism aam ho to uske kinaare wale can kam wali kismon mein gir jaate hain aur unhe bada dikhate hain.

## Hal tak pahuncho

### Example 1: teen tarah ki readings

Do kismein aur teen mumkin readings: low, middle, high. Gaay ke chances 0.5, 0.5, 0 hain, bhains ke 0, 0.5, 0.5. Das naye cans mein 1 low, 5 middle, 4 high hain. Hisse 0.5 aur 0.5 se shuru karo: har middle can aadha-aadha hai, isliye bhains ko 4 + 2.5 = 6.5 can milte hain, yaani hissa 0.65. Agli baar middle can 0.65 bhains hai: 4 + 3.25 = 7.25, yaani 0.725. Kadam 0.8 par rukte hain, jahan 4 + 5 guna 0.8 theek 8 can hai.

**Kyun ye example?** Saaf cans hisse tay karte hain, aur hisse phir shak wale cans tay karte hain.

### Brute force

Yahi kaam seedhe loops se karo, har kism ko one-dimensional bells ki chain ki tarah likhkar. Ye sahi hai, bas bahut cans par dheema hai.

### Optimal

Purane cans se har kism ka mean aur covariance fit karo; kam cans wali kism saanjhe phailaav se thoda udhaar leti hai taaki uski covariance surakshit rahe. Har kism mein naye cans ki density ek hi baar nikaalo, logs mein. Phir do lines dohrao: hisson se multiply karke normalise karo, aur mean lo. Har round naye cans ki likelihood badhata hai, aur jo kism gaayab hai wo 0 ki taraf doobti hai. Achhe classifier ki confusion table ko ulta karne se bhi kaam ke hisse mil jaate hain.

## Code likho

Input padho, `read_new_season` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((n + m) k d^2 + m k r) for r rounds hai aur extra space O(m k) hai.

Aam galti: Ek update karke ruk jaana. Ek round ke baad hisse abhi garmi aur sardi ka mishran hain.

**Cheezein kaisi dikhti hain ye purane data se seekho, aur kitni baar aati hain ye naye data se.**
