## Samasya

**Nodes ki chain ko end se kaise badhate aur ginte hain?**

```text
Input   Output
4       2: 12 15
1 12    2: 40 41
2 40
1 15
2 41
```

Route 1 ko pehle 12 phir 15 milta hai, to uski chain 12 phir 15 hai. Route 2 ko 40 aur 41 isi tarah milte hain. Har line ginti se shuru hoti hai.

## Samasya samjho

- Dono routes do alag chains hain, do head pointers ke saath.
- Naya code hamesha apne route ka aakhri hota hai.

> **Note:** `add_stop` head return karta hai kyunki pehla insert head badal deta hai.

## Hal tak pahuncho

### Example 1: ek route par teen stops

`head = NULL` se shuru karo. 8 jodne par ek node banta hai aur wahi head ban kar return hota hai. 3 jodne par doosra node banta hai; walk 8 par rukta hai, jiska `next` `NULL` hai, aur 3 wahan judta hai. 6 jodne par walk 8 se aage jaakar 3 par rukta hai aur 6 uske baad judta hai. Ginti 8, 3 aur 6 par jaati hai, to 3 milta hai.

**Kyun ye example?** isme dono cases dikhte hain, khali chain bhi aur aakhri node dhundne wali chain bhi.

### Brute force

Har naye code ke liye head se aakhri node tak chalo. Zyada se zyada 2000 codes hain, to worst case mein lagbhag bees lakh steps, jo theek hai.

### Optimal

`malloc` se ek `struct Stop` maango, `code` bharo, aur `next` ko `NULL` karo. Chain khali hai to naya node hi jawab hai. Warna pointer ko `p->next != NULL` tak aage badhao, `p->next = fresh` likho, aur purana head return karo. Ginti bhi wahi walk hai, bas counter ke saath `p != NULL` tak. Koi global ya static tail mat rakho: chains do hain, aur har ek apne head se milni chahiye.

## Code likho

Input padho, `add_stop` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * q) hai aur extra space O(q) hai.

Aam galti: naye node ka `next` set karna bhool jaana, phir walk kisi random address par chala jaata hai.

**List bas ek head pointer hai aur aise nodes jo agle ko point karte hain, ant mein `NULL`.**
