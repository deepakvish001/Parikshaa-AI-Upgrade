## Samasya

**Wo pehla minute batao jab Kabir har minute chalte hue bhi us waqt ke boarding gate par khada ho sake.**

```text
Input        Output
4 3 3 1 10   2
1 2
2 3
3 4
0 4
2 3
6 2
```

Gate 4 sirf minute 0 aur 1 me dikhta hai, 3 minute ke walk ke liye bahut jaldi. Gate 3 minute 2 se dikhta hai, aur Kabir theek tabhi wahan pahunchta hai.

## Samasya samjho

- Kabir har minute chalta hai, to wo kisi gate par ruk nahi sakta.
- Padosi par jaakar wapas aane me 2 minute lagte hain aur wo usi gate par laut aata hai.
- Har announcement minutes ka ek window hai jisme ek gate hai.

> **Note:** Doosri parity wala walk tabhi hota hai jab terminal me odd walkways wala loop ho, aur wo walk lamba ho sakta hai.

## Hal tak pahuncho

### Example 1: teen gates ki line

Gates 1, 2, 3 ek line me lo aur gate 1 se shuru karo. Wo gate 1 par minutes 0, 2, 4 par ho sakta hai, aur gate 2 par 1, 3, 5 par. Agar gate 1 sirf minute 1 ke liye announce ho, to wo chook jaata hai, jabki shuru wahin se hua tha.

**Kyun ye example?** Isse dikhta hai ki chhoti doori ka matlab ye nahi ki chahe hue minute par wahan ho sakte ho.

### Brute force

Jin gates par wo ho sakta hai unka set rakho aur minute-minute aage badhao. Das lakh minutes aur 40000 walkways par ye karib 40 billion steps hain.

### Optimal

Har gate ki do copies banao, ek even minutes ke liye aur ek odd ke liye, aur `(s, even)` se BFS chalao. Isse har gate ka pehla even aur pehla odd minute milta hai. Usi parity ka har baad wala minute bhi possible hai, kyunki wo aage-peeche chal sakta hai. Har announcement aur parity ke liye BFS value aur window start me se bada lo, zaroorat ho to 1 jodkar parity theek karo, aur dekho ki wo window ke andar aur `E` se pehle hai. Pehla announcement jisme mil jaaye wahi jawab deta hai.

## Code likho

Input padho, `earliestBoarding` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:gate-changes-while-you-walk-run]]

Time complexity O(n + m + k) hai aur extra space O(n + m) hai.

Aam galti: ise normal shortest path samajhna aur Kabir ko gate par wait karne dena.

**Jab ruk nahi sakte, to time ki parity yaad rakho.**
