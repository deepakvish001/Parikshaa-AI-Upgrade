## Samasya

**Mile-jule cart ke kai sawaalon ka jawab do, bina jawab saamaan ki classes mein likhe.**

```text
Input                 Output
6                     51
book atlas 300 40     2120
fruit mango 90 1500   book:atlas fruit:mango:1500g lamp:sun:9w
lamp sun 250 400 9
tax
weight
labels
```

Fruit 135 ka hai, uska 5 % 6 hai; lamp 45 deta hai. Weight 220, 1500 aur 400 milkar 2120 hain.

## Samasya samjho

- Saamaan sawaalon ke baare mein sirf `accept` jaanta hai.
- Har visitor mein saari kismon ke liye ek hi sawaal hai, isliye tax ka poora niyam ek jagah padha ja sakta hai.
- Result visitor ke object mein rehta hai, isliye do visitors ek doosre ko nahi chhedte.

> **Note:** Code do calls se chuna jaata hai: item method chunta hai, visitor niyam chunta hai. Ise double dispatch kehte hain.

## Hal tak pahuncho

### Example 1: chhoti dukaan ka bill

Cart mein 30 rupaye ke do lamp hain. Har ek tax visitor par `visitLamp` call karta hai. 30 ka 18 % har baar 5 hai, isliye total 10 hai, na ki 10.8 jo ant mein round ho.

**Kyun ye example?** Isse dikhta hai ki kaun kisko call karta hai, aur rounding ek item ke visit ke andar hi honi chahiye.

### Brute force

Har saamaan mein `tax`, `weight` aur `label` methods daalo. Aaj chal jaata hai. Kal cost ka sawaal aaya to teeno classes phir khulengi, aur dukaan ke niyam tukdon mein pade rahenge.

### Optimal

Saamaan ki kismein wahi rehti hain aur sawaal badhte hain, isliye sawaalon ko class banao. `Cart` saamaan rakhta hai aur sirf `accept` jaanta hai. `Book` khud ko dekar `visitBook` call karti hai; class kahin nahi poochi jaati. Program ka `CostVisitor` bina badlaav ke fit hota hai. Keemat ye hai: nayi kism ka saamaan matlab har visitor mein naya method.

```text
  Cart ---0..*---> «interface» Item        «interface» Visitor
  add, visit         accept(visitor) ----> visitBook, visitFruit,
                       ^    ^    ^         visitLamp
                       |    |    |           ^    ^    ^    ^
                    Book  Fruit  Lamp        |    |    |    |
                                           Tax Weight Label Cost
                                                    (the program's)
```

## Code likho

Ek `Cart` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) for a question hai aur extra space O(n) hai.

Aam galti: `Cart` ke andar visitor ya item ki class dekhna. Teen jaane hue visitors chalte hain, aur chauthe ko koi saamaan nahi milta.

**Visitor tab lo jab kismein pakki hon aur sawaal nahi.**
