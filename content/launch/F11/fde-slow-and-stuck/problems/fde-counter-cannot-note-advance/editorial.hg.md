## Samasya

**Row mein wo proof rakho jo uske shabdon se milta hai, bina counter ko rukaaye.**

```text
Input
1
{"tries": 2, "rows": {"701": {"design": "K2", "words": "Asha weds Ravi", "advance": 2000, "proof": ""}}, "make": ["701"], "takes": [40], "counter": []}

Output
{"drawings": 1, "rows": {"701": {"advance": 2000, "design": "K2", "proof": "K2: Asha weds Ravi", "words": "Asha weds Ravi"}}, "said": ["done"], "waited": 0}
```

Drawing ke dauraan kuch nahi hota. Uske baad row wahi kehti hai jo pehle, isliye proof andar jaata hai.

## Samasya samjho

- Lock row ko bachata hai. Drawing ko sirf do fields ki copy chahiye, row nahi.
- Lock ke bina do cheezein bigad sakti hain: tumhara proof purana ho sakta hai, aur tumhara likhna doosron ka likha mita sakta hai.
- Advance se tasveer nahi badalti. Cancel hua order wapas nahi aana chahiye.

> **Note:** Ek user wali test machine par ye program bilkul sahi dikhta hai. Poochho ki row jab pakdi hui hai tab use aur kaun chahta hai.

## Hal tak pahuncho

### Example 1: order 810, do drawings allowed

Shabd hain "Mira weds Jay". Read, unlock, draw. Is beech counter 1000 ka advance likhta hai aur mausi "Jay" ko "Jai" karti hain. Lock aur read: shabd alag hain, isliye unlock aur phir draw. Is baar kuch nahi badalta. Proof 1000 ke advance wali row mein jaata hai.

**Kyun ye example?** Ek hi row mein dono tarah ke badlaav aate hain, ek jo tasveer ke liye maayne rakhta hai aur ek jo nahi.

### Brute force

Lock, read, draw, write, unlock. Result hamesha sahi hai, aur isi liye galti kisi ko nahi dikhi: baaki sab ka ek minute jaata hai.

### Optimal

Ek loop. Lock ke andar row padho. Order nahi raha: bata do. Haath ka proof agar isi design aur inhi shabdon se bana hai to use isi row mein rakho aur likho. Warna unlock karo, aur drawing bachi ho to row abhi jo kehti hai usse banao aur wapas aao.

## Code likho

Input padho, `make_proof` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(tries) drawings per order hai aur extra space O(1) hai.

Aam galti: Drawing se pehle wali row wapas likh dena. Proof theek hai, par pitaji ke 5,000 rupaye system se gayab hain.

**Lock utni der rakho jitni der likhte ho, utni der nahi jitni der rukte ho.**
