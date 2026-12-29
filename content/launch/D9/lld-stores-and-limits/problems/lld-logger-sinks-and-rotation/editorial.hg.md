## Samasya

**Har record un sab targets ko bhejo jo use chahte hain, us target ke look mein, aur log files chhoti rakho.**

```text
Input                         Output
8                             1
file shop 25 1                > W low stock
attach a console short info   2
attach a shop plain debug     > I bus late
log a debug gate open         2
log a warn low stock          0
log a info bus late           warn: low stock
log b warn low stock          info: bus late
files shop
```

`debug` sirf file mein jaata hai. Har line apni ek file bhar deti hai, aur ek hi purani file rehti hai, isliye ant mein pehli line nahi hai.

## Samasya samjho

- Teen sawaal, teen maalik: kise chahiye (`Logger`), kaisa dikhe (format), kahan jaaye (sink).
- Least level sink aur format ke jode ka hai, sink ka nahi: ek file ke do ho sakte hain.
- Rotation file ka apna kaam hai. Logger ko pata hi nahi ki file bhar sakti hai.

> **Note:** Interface ke peeche badle jaane wale parts ko aksar strategy kehte hain. Yahan do tarah ke saath saath hain.

## Hal tak pahuncho

### Example 1: bus stand ka log

Ek file ka limit 9 hai aur wo 2 rakhti hai. `W late` mein 6 characters hain, wo pehli file mein jaata hai. `I ok` mein 4 hain; 10, 9 se upar hai, isliye doosri file shuru hoti hai. `I go` se wo 8 tak pahunchti hai aur wahi rehti hai. Jawab do files hain, ek line wali aur do line wali.

**Kyun ye example?** Isse dikhta hai ki sirf current file ka size ginta hai, aur check line jodne se pehle hota hai.

### Brute force

Ek method jisme console ya file ka ek `if` ho aur plain ya short ka doosra. Do do se chaar cases bante hain, aur program ka apna sink kisi mein nahi baithta.

### Optimal

Targets ki list rakho jisme sink, format aur least level ki jagah ho. `log` jagah compare karta hai aur aage deta hai. `RollingFile` zaroorat ho to pehle jagah banata hai, phir line jodta hai, aur `files()` bahar wali list aur andar ki har list dono copy karta hai.

```text
                     Logger
                     attach, log
                        | 0..*
                        v
  «interface»        Target         «interface»
     Sink <--------- least -------> LineFormat
   write(line)                      format(level, text)
    ^      ^                         ^       ^       ^
    |      |                         |       |       |
 Rolling  Console               Plain-    Short-   CountFormat
 File     (program's)           Format    Format   (program's)
```

## Code likho

Ek `Logger` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(t) for a log over t targets hai aur extra space O(t + kept lines) hai.

Aam galti: `files()` mein sirf bahar wali list copy karna. Caller ke paas lines ki asli lists rehti hain, aur wahan ka ek `clear` log khaali kar deta hai.

**Har faisle ko ek maalik do, phir nayi kism ke liye baaki classes nahi badalni padti.**
