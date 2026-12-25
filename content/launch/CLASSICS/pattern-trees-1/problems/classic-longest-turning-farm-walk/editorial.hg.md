## Samasya

**Neeche jaati aisi walk ke sabse zyada kadam batao jo baari baari left aur right jaaye.**

```text
Input   Output
6       3
2 3
0 4
0 0
5 6
0 0
0 0
```

Walk 1, 2, 4, 5 left, right, left jaati hai, yaani 3 kadam. Is tree me koi walk isse zyada baar nahi mudti.

## Samasya samjho

- Walk sirf junction se uske do children me se kisi ek par jaati hai.
- Wo kahin se bhi shuru ho sakti hai, aur pehli side koi bhi ho sakti hai.
- Jawab me kadam ginte hain, junctions nahi.

> **Note:** Ek kadam wali walk hamesha mudti walk hai, to do junctions wale kisi bhi tree ka jawab kam se kam 1 hai.

## Hal tak pahuncho

### Example 1: ek walk jise dobara shuru karna padta hai

Gate se left A, phir left B, phir right C. Walk gate, A me 1 kadam hai. A se B phir left hai, to A se 1 length ki nayi walk shuru hoti hai. B se C mudta hai, to us walk me 2 kadam hain.

**Kyun ye example?** Isse dikhta hai ki side dobara aane ke baad bhi aakhri kadam kaam ka hai.

### Brute force

Har junction se dono taraf neeche chalo. 60000 junctions ki ek mudti line me ye karib 1.8 billion kadam hain.

### Optimal

Har walk kisi kadam par khatam hoti hai, to har junction ke liye wahan khatam hone wali sabse lambi mudti walk jaanna kaafi hai. Uska aakhri kadam parent se aane wala kadam hai. Agar parent doosri side se aaya tha, to parent ki length me 1 jodo. Usi side se aaya tha to length 1 hai. Gate ka koi aakhri kadam nahi, to uske children ko 1 milta hai. Apni queue se parents ko children se pehle dekho aur maximum rakho.

## Code likho

Input padho, `longestZigzag` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-longest-turning-farm-w-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: same side ke baad 0 se shuru karna, ya sirf gate se shuru hone wali walk dekhna.

**Direction aur length tree me neeche le jao.**
