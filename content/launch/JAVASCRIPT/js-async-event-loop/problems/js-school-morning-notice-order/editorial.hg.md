## Samasya

**Har notice ko uski kind ke hisaab se sahi waqt par kaise chalate hain?**

```text
Input             Output
4                 cap
bus later tea     bell
school soon pen   pen
bus soon map      map
bus now cap       tea
```

`cap` ek `now` notice hai, isliye wo tabhi likha jaata hai jab program abhi padh raha hai. Uske baad `bell`. Phir microtasks chalte hain, `pen` pehle aur `map` baad mein, aur uske baad hi timer `tea` likhta hai.

## Samasya samjho

- `bell` chalte code ka ant batata hai: usse pehle ka sab turant likha gaya tha.
- Office ke notices aapke notices ke beech diye jaate hain, isliye dono senders ka order queues tay karti hain, aap nahi.

> **Note:** pehle diya gaya `later` notice bhi aakhir mein diye gaye `soon` notice ke baad aata hai.

## Hal tak pahuncho

### Example 1: microtask se pehle laga timer

Ek `later` notice `fan` do, phir `soon` notice `key`, phir `now` notice `lid`. Calls ke dauraan sirf `lid` likha jaata hai. Phir script `bell` likhkar khatam hoti hai. JavaScript microtask queue khaali karta hai aur `key` likhta hai. Uske baad hi wo timer uthata hai aur `fan` likhta hai.

**Kyun ye example?** isse dikhta hai ki calls ka order log ka order nahi hota.

### Brute force

Koi teen lists mein words jama karke ant mein print kar sakta hai. Ye tabhi chalta hai jab har notice aapke function se guzre. Yahan office apne notices khud deta hai, to aapki lists mein wo aayenge hi nahi aur dono senders sahi se mil nahi paayenge.

### Optimal

JavaScript ke paas sahi queues pehle se hain. Seedhi call abhi chalti hai. `queueMicrotask` (ya resolved promise par `.then`) microtask queue mein daalta hai, jo chalta code khatam hote hi khaali hoti hai. 0 ms wala `setTimeout` timer queue mein daalta hai, jo microtasks ka intezaar karti hai. Har queue first in, first out hai, isliye office aur bus ke notices diye gaye order mein milte hain.

## Code likho

Input padho, `post` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: `soon` ke liye `process.nextTick` use karna; uski apni queue hai jo microtasks se pehle chalti hai.

**Pehle saada code, phir microtasks, phir timers.**
