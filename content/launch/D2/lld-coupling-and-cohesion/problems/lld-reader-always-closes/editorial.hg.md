## Samasya

**Aisa reader banao jiski files har raaste par band hon.**

```text
Input                      Output
5                          open gate
file gate open shut open   close gate
count gate                 3
first gate 5               open gate
count tank                 close gate
state                      open shut open
                           missing tank
                           -1
                           reads 8 open 0
```

`count` teen lines padhta hai aur phir sunta hai ki aur nahi hain. 5 ke saath `first` bhi yahi karta hai. Jo file nahi hai wo -1 deti hai aur band nahi hoti.

## Samasya samjho

- Handle 0 ka matlab hai ki kuch khula nahi, isliye kuch band bhi nahi karna.
- File ka ant, task ka `false` aur error, ye bahar jaane ke teen raaste hain.
- Task khud file khol sakta hai, isliye do handles ek saath zinda ho sakte hain.

> **Note:** Jab methods sirf ek kram mein chalein, aur us kram ko sirf yaaddasht bachaye, to use temporal coupling kehte hain.

## Hal tak pahuncho

### Example 1: `sun`, `rain`, `fog` lines wali file

Ek task `rain` par rukna chahta hai. Reader kholta hai, `sun` aur `rain` deta hai, `false` sunta hai aur band karta hai: do reads. Agar task `rain` par throw kare, to pehle close hota hai aur phir error aage jaata hai.

**Kyun ye example?** Dono raaste loop ko beech mein chhodte hain, jahan close aasani se chhoot jaata hai.

### Brute force

Har method mein open, loop aur close likho. Seedhe raaste par chalta hai. Phir koi jaldi wala return jodta hai, aur ek file khuli reh jaati hai.

### Optimal

Store ka kram sirf `each` jaanta hai. Handle uska apna variable hai, isliye call ke andar ki call ek doosre ko nahi chhedti, aur close `finally` ya destructor mein hai. `count` aur `first` sirf task laate hain aur kram galat kar hi nahi sakte.

```text
  before:   caller --> LogFile: open, nextLine, close
                       right only in this order

  after:    caller --> SafeReader ---------> «interface» Store
                       each(name, task)       open(name)
                       count(name)            next(handle)
                       first(name, n)         close(handle)
                          |
                          v
                       task(line): go on or stop
```

## Code likho

Ek `SafeReader` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(l) for a file of l lines hai aur extra space O(1) besides the answer hai.

Aam galti: Khule handle ko field mein rakhna. Ek read chalta hai, par task ke andar ka doosra `each` pehle ka handle mita deta hai.

**Callers ke liye sahi kram likho mat; use akela mumkin kram bana do.**
