## Samasya

**Do keys se bani queue mein har bus kis jagah khadi hai?**

```text
Input      Output
1          2 1 3
3
50 90 20
60 30 10
```

Bus 2 ki doori sabse badi, `90`, hai, isliye wo jagah 1 par hai. Phir `50` wali bus 1 aur `20` wali bus 3. Bus number ke hisaab se padho to jagah `2 1 3` hai.

## Samasya samjho

- Jawab bus number ke order mein likhna hai, queue ke order mein nahi.
- Zyada kilometre matlab pehle, aur kam wapsi time bhi matlab pehle: ek key ghatte order mein, doosri badhte mein.

> **Note:** aakhri tie rule muft mein milta hai, kyunki `lexsort` stable hai aur barabar buses ko purane order mein rakhta hai.

## Hal tak pahuncho

### Example 1: chaar buses, jinme do ek jaisi

Doori `5 8 5 8` aur wapsi time `9 4 2 4` lo. Bus 2 aur 4 `8` chali aur `4` par aayi, to wo number order mein pehli aur doosri. Bus 1 aur 3 `5` chali; bus 3 `2` par aayi, to wo teesri aur bus 1 chauthi. Queue `2 4 3 1` hai, aur bus number ke hisaab se jagah `4 1 3 2`.

**Kyun ye example?** yahan queue aur jagah saaf taur par do alag lists hain.

### Brute force

Har bus ke liye gino ki kitni buses ki key `(-km, back, number)` chhoti hai. Ginti plus ek uski jagah hai. Ye loop ke andar loop hai, 2000 buses par karib chaalis lakh comparisons.

### Optimal

`np.lexsort((back, -km))` dhulne ke order mein indices deta hai; uski aakhri key main key hoti hai, aur `km` ko negative karne se badi doori pehle aati hai. Order batata hai har jagah par kaun si bus hai. Ise palatne ke liye khaali array banao aur `places[order] = np.arange(1, n + 1)` likho. Bus `order[0]` ko `1` milta hai, `order[1]` ko `2`, aur aise hi aage.

## Code likho

Input padho, `queue_places` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: `order + 1` return karna, jo un chhote examples par sahi lagta hai jahan order apna hi ulta hota hai.

**Sort jagah ko item deta hai; usi se assign karo to item ko jagah milti hai.**
