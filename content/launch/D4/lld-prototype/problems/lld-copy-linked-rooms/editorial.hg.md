## Samasya

**Part ko un sab ke saath copy karo jahan tak wo le jaata hai, aur links ka aakaar wahi rakho.**

```text
Input          Output
7              hall:2 kitchen:1
room hall      no
room kitchen
link 1 2
link 2 1
copy 1 1
walk 3
same 1 3
```

Hall aur kitchen ek doosre par ishaara karte hain. Unki copies bhi, aur koi copy purane room par ishaara nahi karti.

## Samasya samjho

- Part kya hai aur kis par ishaara karta hai, ye do baatein hain: `blank()` pehli deta hai, copier doosri jodta hai.
- Do parts tabhi ek hain jab wo ek hi object hon. Label is baare mein kuch nahi batata.
- Memory copier jitna jeeti hai, isliye do calls parts share kar sakti hain.

> **Note:** Purane se naye tak ki aisi memory ko identity map bhi kehte hain.

## Hal tak pahuncho

### Example 1: ek dukaan jisme ek saanjhi lift hai

`shop` aur `cellar` dono lift `goods` par ishaara karte hain, aur lift `shop` par. Copier `shop` ka blank likh leta hai, phir uska link leta hai: `goods` ka blank. `goods` se wo phir `shop` par aata hai aur copy mil jaati hai, isliye circle band ho jaata hai. Baad mein `cellar` copy ho to lift ki copy bhi mil jaati hai.

**Kyun ye example?** Isme ek circle hai, ek saanjha part, aur ek doosri call.

### Brute force

Har part apne links ke saare parts ko clone kare. Tree ke liye ye theek hai. Saanjha part har raaste ke liye alag copy hota hai, aur circle khud ko hamesha call karta rehta hai.

### Optimal

`Copier` ke paas purane object se copy tak ka map hai. Part anjaan ho to wo blank banata hai, turant rakh leta hai aur purane part ko list mein daalta hai. Loop list se parts nikaalta hai aur copy ko copy se link karta hai. Har part ek baar banta hai aur har link par ek baar chalte hain. Copier sirf `Part` ko jaanta hai, isliye lift ke liye alag line nahi chahiye, aur memory rooms mein bikhri nahi.

```text
   Copier ----------------------> «interface» Part <--.
   copy(part)                     label, rename       | links
   memory: old part -> its copy   links, link(part) --'
                                  blank()
                                    ^        ^
                                    |        |
                                  Room      Lift (the program's)
                                  0..* links  0..1 link

   hall <--> kitchen     copy     hall' <--> kitchen'
      \      /          ----->        \      /
       store                           store'
```

## Code likho

Ek `Copier` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(p + l) for p parts and l links hai aur extra space O(p) hai.

Aam galti: Copy ko tab rakhna jab wo poori ho jaaye. Circle mein uski zaroorat usse pehle padti hai, aur copier bina ant ke usi part par lautta rehta hai.

**Pehle copy yaad rakho, phir links par chalo.**
