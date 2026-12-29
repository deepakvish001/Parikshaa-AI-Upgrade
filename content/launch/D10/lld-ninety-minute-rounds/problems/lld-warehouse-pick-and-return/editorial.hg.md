## Samasya

**Saamaan rakho, reserve karo, kisi bhi walk se uthao aur wapas lo, aur ginti hamesha sahi rahe.**

```text
Input                 Output
11                    yes
house nearest         yes
rack a 10 2           a:10 b:4
rack b 10 9           yes
put rice 14           8
reserve o1 rice 6     no
available rice        a:rice:6
reserve o2 rice 9     rice:4
pick o1               ok
show a                10
back o1 rice 2 good
available rice
```

Rack `a` par 10 aur `b` par 4 hain. Paas wala rack `a` chhe ke chhe piece deta hai, phir do achhe piece usi par lautte hain.

## Samasya samjho

- Teen sawaal alag rehte hain: rack par kya hai, order ke liye kya reserve hai, aur kaun sa rack pehle aata hai.
- `available` kabhi store nahi hota. Wo racks ke piece hain, khule reserve ghata kar.
- Return ko order ke poore itihaas se milaya jaata hai, ek call se nahi.

> **Note:** Round mein jaldi bol do ki reservation ka koi rack nahi hota. Isse zyadatar code bach jaata hai.

## Hal tak pahuncho

### Example 1: do rack par ek item

Rack `p` aur `q` par chai ke 3 aur 5 piece hain. 4 ka order, sabse bhara rack pehle, to 4 `q` se aate hain. Sabse khaali pehle ho to 3 `p` se aur 1 `q` se.

**Kyun ye example?** Order aur rack wahi hain; sirf walk badla.

### Brute force

Reserve karte waqt har piece ka rack tay kar do. Phir baad mein aaya saamaan kaam nahi aata, cancel ko kai chhote note mitane padte hain, aur walk purane numbers par faisla karta hai.

### Optimal

`Rack` apni jagah sambhalta hai, `Order` apne reserve aur returns, aur `Warehouse` unhe jodta hai. Pick karte waqt `Walk` se rank lekar sort hota hai. Chalne ka naya tareeka ek nayi class hai. Achha return `putAway` ko call karta hai, isliye sab-ya-kuch-nahi ka niyam ek hi jagah rehta hai.

```text
                              «interface»
  Warehouse ------------------> Walk
   | addRack, putAway          rank(rack, pieces)
   | reserve, pick, cancel       ^   ^   ^
   | takeBack, show              |   |   |
   |                      the program's walks
   |---- 0..* ---> Rack    room, goods
   |                       free, add, take
   |---- 0..* ---> Order   promised, returned, picked
```

## Code likho

Ek `Warehouse` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r log r + o) for a call hai aur extra space O(r + o) hai.

Aam galti: Pehle rack bharna aur baad mein pata chalna ki baaki nahi aata. Pehla piece hilne se pehle poori jagah dekho.

**Pehle sab check karo, phir sab badlo, aur har number ka ek hi maalik rakho.**
