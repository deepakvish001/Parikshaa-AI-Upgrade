## Samasya

**Jab pata na ho ki kitne bag hain, to do do karke kaise uthaoge?**

```text
Input       Output
5           2 11
4 7 2 9 6   2 11
            1 6
            3
```

Weights 4 aur 7 pehla chakkar banate hain, 2 aur 9 doosra. Teesre chakkar mein pehla `next` 6 deta hai aur doosra `StopIteration` raise karta hai, isliye 6 akela jaata hai. Teen chakkar print hote hain.

## Samasya samjho

- Ant chakkar se pehle bhi aa sakta hai aur chakkar ke beech mein bhi.
- Count batata hai ki chakkar mein ek bag tha ya do.

> **Note:** weight 0 asli bag hai, ant ka nishaan nahi.

## Hal tak pahuncho

### Example 1: teen halke bag

Weights 3, 0, 8 lo. Pehla `next` 3 deta hai aur doosra 0: `(2, 3)` likho. Agle chakkar mein pehli call se 8 milta hai. Doosri call `StopIteration` raise karti hai: `(1, 8)` likho aur ruko.

**Kyun ye example?** isme 0 weight wala bag bhi hai aur chakkar ke beech mein ant bhi.

### Brute force

Sab kuch list mein copy karo aur do do ke slices lo. Chalta hai, par saare bag ek saath chahiye; `next` ko ek baar mein sirf do chahiye.

### Optimal

Hamesha chalne wala loop lagao. Pehla `next` apne alag `try` mein rakho: raise ho to saare bag khatam, list return karo. Doosra `next` alag `try` mein: raise ho to haath wala bag ek bag ka chakkar hai, phir return. Warna do bag ka chakkar likho.

## Code likho

Input padho, `trips` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: dono calls ke aas paas ek hi `try` lagana. Doosri call raise kare to pehla bag iterator se nikal chuka hai aur kho jaata hai. `zip(bags, bags)` bhi use aise hi khota hai.

**Socho iterator kahan khatam ho sakta hai, aur wahin pakdo.**
