## Samasya

**Kaunsi do classes set ka log sahi banati hain aur zinda gear ginti hain?**

```text
Input   Output
2       +L5
2 5     +C5
6       +M5
        ready 5
        wrap 5
        -M5
        -C5
        -L5
        after 5
        onSet 0
        onSet 0
```

`Shot(5)` light, camera aur mic banata hai, phir `ready 5` print karta hai. Use koi naam nahi diya, isliye wo turant marta hai: `wrap 5`, phir mic, camera, light. Uske baad hi `after 5` chalta hai.

## Samasya samjho

- By value liya gaya parameter ek naya object hai, isliye use copy constructor banata hai.
- Ginti mein copies aur store wala gear bhi aata hai.

> **Note:** initialiser list ka order kuch tay nahi karta; declaration ka order karta hai.

## Hal tak pahuncho

### Example 1: ek copy

Id 8 ka ek shot banao aur use by value function ko do. Pehle `+L8 +C8 +M8 ready 8`. Call members ko ek ek copy karta hai: `*L8 *C8 *M8`, aur chhe gear zinda hain. Call khatam hote hi copy `wrap 8` print karke `-M8 -C8 -L8` pack karti hai. Baad mein asli shot bhi yahi karta hai, aur ginti phir zero.

**Kyun ye example?** ek hi object ne dono tarah ka janam aur ek jaisi maut dekhi.

### Brute force

Saare zinda gear ki list rakho: janam par push, maut par remove, aur length hi ginti. Ye sahi hai, par `remove` poori list chalta hai. Chalis hazaar store wale pieces aur hazaaron temporaries ke saath ye arbon kadam hain.

### Optimal

Sirf number chahiye, to ek static `int` kaafi hai: constructor aur copy constructor mein ek jodo, destructor mein ek ghatao. Baaki kaam language karti hai. Light, camera, mic ko isi order mein declare karo to wo isi order mein bante hain aur shot ke destructor ki body ke baad ulte order mein marte hain.

## Code likho

Ek `Shot` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(s) hai.

Aam galti: copy constructor bhool jaana. Tab copy chupchap ban jaati hai, uska destructor phir bhi ghatata hai, aur ginti galat ho jaati hai.

**Declaration order banata hai, ulta order todta hai, aur har janam gino, copy bhi.**
