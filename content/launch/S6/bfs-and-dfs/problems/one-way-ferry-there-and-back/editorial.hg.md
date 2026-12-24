## Samasya

**1 se t aur t se 1 wapas ki kam se kam rides ka jod batao.**

```text
Input   Output
5 6 4   5
1 2
2 4
4 5
5 3
3 1
2 3
```

Island 4, island 1 se 2 rides par hai. Island 4 se ferries 5, 3 aur phir 1 tak le jaati hain, yaani 3 rides. Kul 5.

## Samasya samjho

- Ferry apne pehle island se doosre tak ka ek arrow hai.
- Wapsi ek naya sawaal hai aur uski lambai alag ho sakti hai.
- Kisi bhi hisse ka route na ho to -1 print karo.

> **Note:** Directed graph me a se b pahunchne ka matlab ye nahi ki b se a pahunch sakte ho.

## Hal tak pahuncho

### Example 1: one-way ferries ki ek ring

Ferries 1-2, 2-3, 3-4, 4-1 aur t = 2 lo. Jaane me 1 ride. Wapsi 2, 3, 4, 1 se hoti hai, yaani 3 rides. Kul 4.

**Kyun ye example?** Ring me dono hisse bahut alag hote hain, chahe wahi do islands jodte hon.

### Brute force

Har hisse ke liye saari ferries baar baar padhkar ride ginti ghatao jab tak kuch badle. Lambi ring me 60000 baar padhna padta hai.

### Optimal

Har ferry sirf uske start se store karo. 1 se queue search chalao aur t ki ginti padho. t se doosri search chalao aur island 1 ki ginti padho. Dono -1 na hon to jodo.

## Code likho

Input padho, `roundTrip` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-way-ferry-there-and-back-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: pehle jawab ko double karna, ya ferries dono direction me rakhna.

**Arrows ho to wapsi ki apni alag search hoti hai.**
