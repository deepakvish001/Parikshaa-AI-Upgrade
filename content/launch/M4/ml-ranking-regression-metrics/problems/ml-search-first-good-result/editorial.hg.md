## Samasya

**Har k ke liye batao ki kitni searches samay par achha result dikhati hain, aur pehla achha result ausatan kitna upar hai.**

```text
Input       Output
1           0.333333 0.333333
3 5 3       0.666667 0.500000
1 0 0 1 0   1.000000 0.611111
0 0 1 0 0
0 1 0 0 1
1 2 3
```

Pehli achhi jagahein 1, 3 aur 2 hain. k = 1 par sirf pehli search ginti mein hai, isliye dono numbers 1/3 hain. k = 3 par sab hain: 1 + 1/3 + 1/2 yaani 1.8333, aur uska teesra hissa 0.6111 hai.

## Samasya samjho

- Jagah 1 se gini jaati hai, jabki array ki position 0 se shuru hoti hai.
- Row ka sirf pehla achha result maayne rakhta hai.
- `ks` ka order jawab mein bana rehta hai, value dobara aaye tab bhi.

> **Note:** Hit rate jagah 1 aur jagah 10 mein farq nahi bata sakta. MRR bata sakta hai: wo 1 se 0.1 par girta hai.

## Hal tak pahuncho

### Example 1: kurta ki search

Chaar searches ke pehle achhe results jagah 2, kahin nahi, 5 aur 1 par hain. k = 4 par teesri search der se hai. Chaar mein se do ginti mein hain, isliye hit rate 0.5 hai. MRR (1/2 + 0 + 0 + 1) / 4 = 0.375 hai.

**Kyun ye example?** Isme dono tarah ke zero hain: ek search jisme kuch achha nahi, aur ek jiska achha result der se aata hai.

### Brute force

Har k ke liye har row mein phir se achhe result ya ant tak chalo. 200,000 results aur k ki 20 values par ye Python mein 4 million steps ho sakte hain.

### Optimal

Pehli achhi jagah sirf row ki baat hai. Sabse badi value ki jagah use saari rows ke liye ek saath de deti hai, aur bina 1 wali rows ko har k se aage ki jagah milti hai. Phir jagahon aur `ks` ki table batati hai ki kaun ginti mein hai, aur uske column means hi jawab hain. Row se bade k ke liye alag se kuch nahi karna.

## Code likho

Input padho, `first_good` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q · m + c · q) hai aur extra space O(c · q) hai.

Aam galti: Zeros ki row par bhi sabse badi value ki jagah maan lena. Wo position 0 kehti hai, isliye sabse kharab searches perfect dikhti hain.

**Pehli achhi jagah ek baar nikaalo, phir use sirf k se compare karo.**
