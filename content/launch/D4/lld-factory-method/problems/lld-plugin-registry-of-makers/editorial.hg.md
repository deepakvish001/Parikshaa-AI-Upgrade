## Samasya

**Plug-ins ko naam se banao, par banane wali class mein kisi plug-in ka naam mat likho.**

```text
Input             Output
9                 yes
install total     yes
install limit     yes
own double        double limit total
names             made
make a total 10   15
send a 5          20
send a 5          made
make b double 2   14
send b 7
```

`a` 10 se chalne wala total hai, isliye do baar 5 se 15 aur 20 milta hai. `b` program ka plug-in hai jiska setting 2 hai, aur 7 se 14 banta hai.

## Samasya samjho

- Maker banane ka vaada hai, isliye use rakhne se kuch banta nahi.
- Har `create` maker ko phir call karta hai, isliye har item ki apni state hai.
- Class kaise banti hai ye khud class jaanti hai: `install` isi ke liye hai.

> **Note:** Makers ki aisi table ko registry kehte hain, aur ye aisi factory hai jo program ke chalte waqt badh sakti hai.

## Hal tak pahuncho

### Example 1: phone jisme naya app aata hai

`own zoom` ek maker rakhta hai, aur `calls` 0 hai. `make p zoom 3` use call karta hai, `calls` 1 hai aur `send p 5` se 15 milta hai. `remove zoom` ke baad naya nahi ban sakta, par `send p 5` ab bhi 15 deta hai.

**Kyun ye example?** Isse teen waqt alag dikhte hain: register karna, banana aur istemal karna.

### Brute force

`create` mein `total` ka ek `if` aur `limit` ka ek `if` likho. Chhota hai aur dono par sahi. Program aisa naam register karta hai jo input se aata hai, aur koi `if` use nahi jaan sakta.

### Optimal

Registry mein naam se maker ka ek map hai. `register` naam khaali ho to rakhta hai, `create` dhoondhkar call karta hai, `names` keys se sorted list banata hai. Har plug-in apna constructor khud register karta hai. Ab registry sirf `Plugin` par tiki hai, aur nayi class ke liye usme kuch nahi badalta.

```text
  PluginRegistry  --- 0..* (by name) --->  Maker
  register, unregister                     setting -> Plugin
  create, names                                 | makes
      ^        ^                                v
      | install(registry)                   «interface»
      |        |                              Plugin
      |        |                           handle(number)
  RunningTotal UpperLimit                       ^
      |        |            and Times           |
      +--------+-------- (the program's) -------+
```

## Code likho

Ek `PluginRegistry` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a create, O(n log n) for names hai aur extra space O(n) hai.

Aam galti: Har naam ke neeche bana banaya object rakhna. Pehla `make` sahi lagta hai, aur doosre ko purana sum aur purana setting milta hai.

**Cheez kaise banti hai ye rakho, bani hui cheez nahi.**
