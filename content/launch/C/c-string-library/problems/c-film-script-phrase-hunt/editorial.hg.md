## Samasya

**Script mein phrase jahan jahan se shuru hota hai wo sab gino, aur pehli aur aakhri jagah batao.**

```text
Input         Output
oh ha ha ha   2 4 7
3             1 1 1
ha ha         0 0 0
oh
no
```

`oh ha ha ha` mein phrase `ha ha` jagah `4` aur `7` se shuru hota hai. Doosri copy pehli wali ke aakhri `ha` se shuru hoti hai.

## Samasya samjho

- `strstr(script, phrase)` pehle match ka pointer deta hai, ya `NULL`.
- Jagah matlab wo pointer minus `script`, plus 1.

> **Note:** matches ke characters share ho sakte hain.

## Hal tak pahuncho

### Example 1: teen overlap karte letters

`baaab` mein `aa` dhoondho. Pehli call index 1 deti hai, to jagah 2 first aur last dono ban jaati hai. Index 2 se dobara dhoondhne par index 2 milta hai, jagah 3: count 2 aur last 3 ho jaata hai. Index 3 se sirf `ab` dikhta hai aur `NULL` aata hai. Jawab `2 2 3` hai.

**Kyun ye example?** poora match kood kar index 3 se shuru karte to doosri copy kho jaati.

### Brute force

Script ki har starting jagah par phrase compare karo. Worst case mein lagbhag chalis lakh character checks hain, jo yahan theek hai.

### Optimal

Script par `strstr` call karo. Jab tak result `NULL` nahi hai, use jagah mein badlo, pehli baar ho to `first` mein rakho, `last` mein hamesha rakho, count ek badhao, aur `strstr` ko `p + 1` par dobara chalao. Har start ek hi baar milta hai, kyunki har search pichhle start ke theek aage se hoti hai.

## Code likho

Input padho, `hunt` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * 1000 * 20) hai aur extra space O(1) hai.

Aam galti: `p + strlen(phrase)` se aage badhna, jo sirf bina overlap wali copies ginta hai.

**Overlap bachana hai to ek character aage badho.**
