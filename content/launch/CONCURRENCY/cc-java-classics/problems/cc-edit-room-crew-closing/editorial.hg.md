## Samasya

**Aisa pool kaise banao jo accept kiya hua poora kare, der se aaya mana kare, aur fail hote jobs jhel le?**

```text
Input     Output
2 4 3     accepted 3 refused 1
ok 5      tries 1 2 1 0
flaky 7   sum 14
chain 2   failed 0
ok 9      follow-ups 0
          threads 2 alive 0
          idle crew closed
```

Teen jobs accept hote hain aur chautha refuse. Flaky job do baar chalta hai, to `sum` 5 + 7 + 2 hai.

## Samasya samjho

- "Band" ka matlab bahar se naye jobs band, pehle se kiya vaada nahi.
- Doosri koshish accept hue job ka hissa hai, isliye `submit` se nahi jaani chahiye.

> **Note:** `await` threads ke khatam hone ka wait karta hai, jo `join` theek yahi karta hai.

## Hal tak pahuncho

### Example 1: band hone ke baad failure

Ek worker, jobs `flaky 3` aur `ok 4`, counter band. Worker job 1 leta hai, wo throw karta hai. Queue mein ab job 2 aur phir dobara job 1 hai. Job 2 chalta hai, phir job 1 safal hota hai. Ab queue khaali aur band hai, to worker khatam hota hai aur `await` lautta hai.

**Kyun ye example?** retry `shutdown` ke baad hota hai, aur doosre job ke peeche.

### Brute force

Har job ke liye naya thread ho to queue nahi chahiye, par threads jobs ke saath badhte hain, aur output mein `t` se zyada threads dikhte hain.

### Optimal

Tasks ki queue rakho, har task mein flag ki ye doosri koshish hai ya nahi, aur ek `closed` flag, sab ek lock ke andar. Queue khaali ho aur pool khula ho to worker wait kare. Wo tabhi nikle jab queue khaali aur pool band ho. Job lock ke bahar `try` mein chalao; pehli failure par use seedha queue mein daalo, doosri par gino. `shutdown` flag set karke `notifyAll()` call kare, aur `await` workers ko join kare.

## Code likho

Ek `CrewPool` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n + t) hai.

Aam galti: `closed` set hote hi workers ko rok dena, ya `notify` se sirf ek ko jagana.

**Shutdown darwaza band karta hai, andar aa chuka kaam nahi.**
