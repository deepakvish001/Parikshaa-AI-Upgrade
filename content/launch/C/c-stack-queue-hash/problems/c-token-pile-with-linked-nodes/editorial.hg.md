## Samasya

**Do linked stacks kaise banayein aur bina naya node banaye ek se doosre mein node kaise le jaayein?**

```text
Input    Output
4        1 0
1 1 11   2 0
1 1 12   moved 12
3 1      12
2 2      1 11
         0
         0
```

Do push ke baad pile 1 mein 11 ke upar 12 hai. Move 12 wala node pile 2 par le jaata hai aur wahan ka pop use free karta hai. Pile 1 mein 11 bachta hai, aur clear ke baad koi node zinda nahi.

## Samasya samjho

- Move sirf pointers aur sizes badalta hai; koi node na banta hai na free hota hai.
- Jitne node bane utne ant tak lautane hain.

> **Note:** khaali pile se move dono piles ko waisa hi chhode.

## Hal tak pahuncho

### Example 1: ek dher ko doosre mein palatna

Pile 1 par 1 aur phir 2 push karo, to wo 2, 1 padhta hai. Ek baar move: 2 wala node ab pile 2 ka head hai. Phir move: 1 wala node uske aage judta hai, to pile 2 1, 2 padhta hai. Dher palatne se order ulta ho jaata hai.

**Kyun ye example?** ye dikhata hai ki move wahi pop aur push hai, bas node wahi rehta hai.

### Brute force

Har list ka top tail par rakho aur har push, pop aur move par ant tak chalo. Jawab sahi hai, par ek operation ka kharcha dher ke saath badhta hai.

### Optimal

Linked list ka head hi top banne ke liye sabse sahi hai. Push head ke pehle naya node jodta hai. Pop head ko sambhalta hai, head aage badhata hai aur sambhala node free karta hai. Move ek pile par pop ka pehla hissa aur doosri par push ka doosra hissa hai. Clear tab tak pop karta hai jab tak kuch bache.

## Code likho

Input padho, `pile_move` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: purane dher ka bacha hissa sambhalne se pehle hi node ka next badal dena.

**Do pointers badal kar node apna maalik badal leta hai.**
