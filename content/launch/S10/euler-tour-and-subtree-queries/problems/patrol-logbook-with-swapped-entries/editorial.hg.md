## Samasya

**Har swap ke baad batao ki gaon ki list patrol ke pehli-visit order ho sakti hai ya nahi.**

```text
Input     Output
4 3       NO
1 1 2     YES
1 2 4 3   NO
3 4
2 3
3 4
```

Sadkein 2-1, 3-1 aur 4-2 hain. Pehla sudhaar 1 2 3 4 banata hai, aur 3 ke baad 4 nahi aa sakta kyunki uska parent 2, 3 ya 3 ke upar nahi hai. Doosra 1 3 2 4 banata hai, jisme har parent pichhla gaon ya uske upar hai. Teesra 1 3 4 2 banata hai, aur 3 ke baad 4 nahi aa sakta.

## Samasya samjho

- `parent[v]` gaon `v` ke upar wala gaon hai.
- Sudhaar log ko hamesha ke liye badalta hai.
- Patrol ek branch poori karke hi doosri leta hai.

> **Note:** Ek baar chhodi branch me dobara nahi jaate.

## Hal tak pahuncho

### Example 1: ek lambi side wala fork

Sadkein 2-1, 3-2, 4-1 lo. Log 1 2 3 4 me har pair theek hai: 1 ke baad 2 (parent 1), 2 ke baad 3 (parent 2), 3 ke baad 4 (parent 1, 3 ke upar hai). Log 1 2 4 3 me pair 4, 3 fail hai, kyunki 3 ka parent 2 hai aur 2, 4 ya 4 ke upar nahi.

**Kyun ye example?** Isme ek sahi lambi chadhai aur ek galat wapsi dono dikhti hain.

### Brute force

Har swap ke baad current path ka stack rakhkar log replay karo. 30000 swaps aur 40000 gaon par ye karib 1.2 billion steps hain.

### Optimal

Do pehli visits a aur b ke beech patrol sirf upar chadhta hai aur phir ek nayi sadak se utarta hai, to parent[b], a ya a ke upar hona chahiye. Ye kaafi bhi hai: har pair maane to induction se dekhe hue gaon hamesha jude rehte hain, aur chhodi branch me dobara nahi ja sakte, kyunki uska root ab latest gaon ke upar nahi hai. To toote pairs gino. Swap sirf dono positions ke paas wale pairs badalta hai, zyada se zyada chaar alag. Pair ko entry aur exit time se check karo. Log tabhi mumkin hai jab ginti zero ho; isse gaon 1 ka pehle aana bhi pakka hota hai.

## Code likho

Input padho, `checkLog` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:patrol-logbook-with-swapped-en-run]]

Time complexity O(n + q) hai aur extra space O(n) hai.

Aam galti: dono positions padosi hon to saajhe pair ko do baar ginna.

**Poore order ka niyam padosiyon ke niyam me chhupa ho sakta hai, aur wo updates me bhi chalta hai.**
