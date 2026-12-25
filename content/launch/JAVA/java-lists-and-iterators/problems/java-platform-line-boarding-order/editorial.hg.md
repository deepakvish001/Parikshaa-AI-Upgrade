## Samasya

**Line ke dono ends se baari baari lekar use kaise sajayein?**

```text
Input               Output
6 2 1               10 20 60 30 40 50
10 20 30 40 50 60
```

Aage se 10 aur 20, peeche se 60, aage se 30 aur 40, aur aakhri bacha 50.

## Samasya samjho

- Peeche wali baari sabse aakhri passenger ko pehle leti hai.
- Line khatam ho to baari `a` ya `b` se chhoti ho sakti hai.

> **Note:** khaali list par `removeFirst` aur `removeLast` exception dete hain.

## Hal tak pahuncho

### Example 1: chhoti line

1 2 3 4 lo, `a` 1 aur `b` 2. Aage se 1 lo. Peeche se 4 aur phir 3 lo. Aage wali baari 2 leti hai aur line khaali. Order 1 4 3 2 hai.

**Kyun ye example?** ye peeche wale group ka ulta order aur chhota aakhri round dikhata hai.

### Brute force

Ek left aur ek right index rakho aur `line.get(i)` copy karo. Jawab sahi hai, par `LinkedList` index `i` tak node node chalti hai, to 100000 reads mein billions steps lagte hain.

### Optimal

`LinkedList` ek deque bhi hai. Nayi list mein `removeFirst()` `a` baar tak aur `removeLast()` `b` baar tak daalo, har baar pehle `isEmpty()` check karke. `line` khaali ho jaaye to nayi list usme `addAll` karo. Har passenger ek baar hilta hai.

## Code likho

Input padho, `rearrange` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: bina check kiye poore `b` passengers nikaalna.

**Linked list ko uske ends se use karo, index se kabhi nahi.**
