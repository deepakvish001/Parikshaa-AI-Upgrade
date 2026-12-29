## Samasya

**Har booking ek server ko do, aise ki hissa weight ke hisaab se ho aur kisi ko apna hissa ek saath na mile.**

```text
Input               Output
3                   big mid big old big
big 3 mid 1 old 1   big mid
book 5
book 2
```

Sum 5 hai. `big` 3 par jeetta hai, phir `mid` 2 ki barabari jeetta hai, phir `big`, `old` aur `big` aate hain. `big` ke paas 5 me se 3 bookings hain, aur unke beech doosra server hai.

## Samasya samjho

- Score batata hai ki server ka kitna baaki hai: har booking par wo thoda kamaata hai aur chune jaane par deta hai.
- Kul kamaai aur kul bhugtaan barabar hain, isliye booking ke baad scores ka sum hamesha 0 hota hai.
- Weight badle to sab naya shuru hota hai, koi purana hisaab saath nahi aata.

> **Note:** Weight 0 ke server ko alag niyam nahi chahiye. Uska score 0 rehta hai, aur kahin bhi weight ho to kisi aur ka score 0 se upar hota hai.

## Hal tak pahuncho

### Example 1: weights 2 aur 1

`x` ka 2 aur `y` ka 1 lo; sum 3 hai. Scores 2 aur 1: `x` jeetta hai aur -1 par aata hai. Phir 1 aur 2: `y` jeetta hai aur -1 par aata hai. Phir 3 aur 0: `x` jeetta hai, aur dono 0 par hain. Kram `x y x` hai.

**Kyun ye example?** 3 bookings ke baad, yaani weights ke sum ke baad, saare scores phir 0 hain. Isliye kram dohraata hai, aur har round me hissa bilkul sahi hai.

### Brute force

Pichhle badlaav ke baad ki bookings gino aur har score ginti se nikalo. Jawab wahi hain aur score ka matlab dikhta hai, par jahan jodna kaafi hai wahan formula lagta hai.

### Optimal

Scores ki ek list rakho. Ek hi chakkar me har weight jodo aur pehla sabse bada score yaad rakho; phir jeetne wale se sum ghatao. `change` weight likhta hai aur scores ko 0 se bharta hai.

## Code likho

Ek `Weighted` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) per booking hai aur extra space O(n) hai.

Aam galti: Har server ko list me utni baar likhna jitna uska weight hai, aur us par chalna. Hissa sahi hai, par tez server ko poora load ek jhatke me milta hai, aur jhatka hi server ko dheema karta hai.

**Sahi hissa aadha kaam hai; baaki aadha ye hai ki har booking kab aati hai.**
