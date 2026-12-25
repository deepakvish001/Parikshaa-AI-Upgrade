## Samasya

**Entrance chuno aur paths ulte karo taaki sab enclosures tak pahunch sako, ek turn free.**

```text
Input   Output
5       2 0
2 1 5
2 3 4
4 3 7
3 5 1
```

Enclosure 2 se sirf 4 se 3 wala path galat disha me hai, aur wo free me ulta hota hai.

## Samasya samjho

- Tay entrance ke liye wahi paths ulte hote hain jo uski taraf point karte hain.
- Free turn sabse mehnge path ko do.
- Koi path galat na ho to kharcha 0.

> **Note:** Sabse bada galat weight mushkil hissa hai, kyunki use ghata kar undo nahi kar sakte.

## Hal tak pahuncho

### Example 1: chhoti line

Paths 1 se 2 (3) aur 3 se 2 (5) lo. 1 se galat path 5 ka, free me 0. 2 se dono galat, 8 minus 5 yaani 3. 3 se sirf pehla galat, 0.

**Kyun ye example?** Isse dikhta hai ki free turn best entrance badal deta hai.

### Brute force

Har enclosure se tree search karo, galat kharche jodo aur sabse bada yaad rakho. 50000 enclosures par arabon steps.

### Optimal

1 par root karo. Child entrance ka galat kharcha parent ka plus ya minus w hai. Sabse bada galat path teen jagah se aata hai: root se node tak ke route par, node ke subtree me, aur side branches me. Har node ke do sabse ache child values rakho taaki child apne siblings ka best le sake.

## Code likho

Input padho, `bestGate` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:zoo-gate-one-free-turn-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: free turn lagane se pehle entrance chun lena.

**±w wala sum reroot karna aasaan hai; maximum ke liye do best children chahiye.**
