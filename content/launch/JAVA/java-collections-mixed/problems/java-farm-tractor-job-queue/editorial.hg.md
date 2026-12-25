## Samasya

**Jobs add, change aur cancel hote rahen, tab bhi agla job hamesha kaise milega?**

```text
Input          Output
6              yes
add sow 2      yes
add mow 5      yes
change sow 5   sow
run            1 sow
done 1         mow
run
```

`sow` 5 par aata hai aur `mow` se pehle aaya tha, isliye pehle chalta hai. Shuru mein li gayi list ise dikhati hai.

## Samasya samjho

- Pehle priority tay karti hai, phir arrival order.
- Priority badalna nayi arrival nahi hai.

> **Note:** Done list har baar usi object se padhi jaati hai.

## Hal tak pahuncho

### Example 1: job upar gaya

`dig` 3 ke saath job 1 aur `cut` 8 ke saath job 2 add karo. Order cut, dig hai. `dig` ko 8 karo. Wo nikalta hai aur 8 ke saath number 1 bankar wapas jaata hai, to order dig, cut. Run `dig` leta hai, aur done list mein ek naam aa jaata hai.

**Kyun ye example?** purana arrival number tie todta hai.

### Brute force

Ek list rakho aur naam ke liye use dekho, aur sabse achhe job ke liye dobara. 30000 waiting jobs aur 30000 commands ke saath ye karodon steps hain.

### Optimal

Naam se job ka `HashMap` koi bhi job turant deta hai. Priority aur arrival number se ordered `TreeSet` `pollFirst()` se agla job deta hai. Set ke andar job ko kabhi edit mat karo: nikaalo aur naya daalo. `Collections.unmodifiableList(finished)` do, taaki caller naye jobs dekhe par badal na sake.

## Code likho

Ek `Dispatcher` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q log n) hai aur extra space O(n) hai.

Aam galti: `PriorityQueue` use karke cancel par sirf naam bhool jaana, to purana job baad mein chal jaata hai.

**Ek collection dhoondhne ko, ek order ko, dono saath chalein.**
