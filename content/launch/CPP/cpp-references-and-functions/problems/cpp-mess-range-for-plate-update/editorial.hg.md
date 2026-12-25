## Samasya

**Kaunsa loop plates badalta hai, aur kaunsa sirf dekhta hai?**

```text
Input   Output
3 3     10
2 0 5   5
1 1     8
3 2     3 1 4
2 4
```

1 parosne ke baad plates mein 3, 1 aur 6 hain. 2 khaane ka andaaza 1, 0 aur 4 jod kar 5 deta hai aur plates ko chhodta hai. Phir limit 4 sirf 6 ko kaat-ti hai, to kul 8.

## Samasya samjho

- Kind 1 aur 2 asli hain aur aage ke rounds tak rehte hain.
- Kind 3 sirf sawaal ka jawab hai.
- Plate khali ho sakti hai par negative kabhi nahi.

> **Note:** agle round ko andaaza yaad nahi rehna chahiye.

## Hal tak pahuncho

### Example 1: parosne se pehle andaaza

Plates 4 aur 1 lo aur 3 wala andaaza poochho. Loop 4 ko `p` mein copy karta hai, 1 tak ghatata hai aur jodta hai. Phir 1 ko `p` mein copy karta hai, 0 tak ghatata hai aur jodta hai. Jawab 1 hai aur plates ab bhi 4 aur 1 hain. Baad mein `int& p` se 2 parosne par wo 6 aur 3 ho jaati hain.

**Kyun ye example?** loop ka wahi dhaancha ek case mein plates bachata hai aur doosre mein badalta hai.

### Brute force

Index par loop chalao aur plate badalne ke liye `plates[k]` likho, ya andaaze ke liye alag variable. Har ek q round mein wahi n steps hain, kul zyada se zyada bees lakh, to ye bhi tez hai.

### Optimal

Range for har element par baari baari jaata hai. `for (int p : plates)` har ek ko `p` mein copy karta hai, to `p` ko khul kar badlo. `for (int& p : plates)` `p` ko element ka doosra naam banata hai, to har badlav tikta hai. Round ko kya karna hai us hisaab se form chuno, aur usi loop mein sum jodo.

## Code likho

Input padho, `playRound` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * n) hai aur extra space O(1) hai.

Aam galti: parosne wale loop mein `&` bhoolna. Function us round ke liye bharosemand total deta hai, aur agla round purani plates se shuru hota hai.

**`&` nahi, to container mein badlav nahi.**
