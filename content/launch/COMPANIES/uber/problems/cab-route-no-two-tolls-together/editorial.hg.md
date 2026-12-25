## Samasya

**1 se n tak sabse tez trip batao jisme zyada se zyada ek jagah toll ke baad toll ho.**

```text
Input       Output
5 7         4
1 2 1 1
2 3 1 1
3 4 1 1
4 5 1 1
2 4 10 0
1 5 100 0
3 5 2 0
```

Pass ke saath do toll roads aur ek free road 4 minute dete hain.

## Samasya samjho

- Roads one way hain aur dobara use ho sakti hain.
- Toll ke turant baad toll akela pass kharch karta hai.
- Lagataar teen toll me aisi do jagah hain.

> **Note:** Junction tak ka best ek number nahi: pahunche kaise, ye bhi maayne rakhta hai.

## Hal tak pahuncho

### Example 1: pass bachana

1 se 2 aur 2 se 3 toll roads, har ek 1 minute, phir 3 se 4 toll, aur 1 se 3 free road 5 minute ki. Pehle pass use karne se 3 par 2 minute me pahunchte ho par aur toll nahi le sakte. Free road 3 tak 5 minute me pahunchati hai aur pass bacha rehta hai.

**Kyun ye example?** Aage ka step sirf dheere wale raaste se mumkin ho sakta hai.

### Brute force

Saari roads baar baar relax karo jab tak kuch na badle. Lambe route par billions of steps.

### Optimal

Har state (junction, pichhli toll, pass use) hai, har junction par zyada se zyada 4. Toll ke baad toll ke liye bacha pass chahiye, aur wo kharch hota hai. Saare weights positive hain, to Dijkstra sahi hai, aur junction n heap se pehli baar nikle wahi jawab hai.

## Code likho

Input padho, `quickestTrip` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cab-route-no-two-tolls-togethe-run]]

Time complexity O((n + m) log(n + m)) hai aur extra space O(n + m) hai.

Aam galti: Har junction ke liye ek hi distance rakhna. Tez arrival zyada kaam wale ko chhupa deta hai.

**Niyam history dekhta hai to history ko state me daalo.**
