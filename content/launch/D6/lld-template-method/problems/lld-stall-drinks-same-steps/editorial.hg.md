## Samasya

**Steps ka kram ek baar likho aur har drink ko apne do steps bharne do.**

```text
Input      Output
3          boil-2 leaves-4 pour-2 milk-2
tea 2      boil-1 powder-1 pour-1 sugar-3
coffee 1   -
tea 0
```

Tea aur coffee dono mein pehle boil aur teesre number par pour hai. Doosra aur chautha word kism se aata hai. 0 cups ke liye kuch nahi banta.

## Samasya samjho

- `prepare` `Drink` ka hai. Koi kism ise dobara nahi likhti.
- `brew` aur `finish` ka `Drink` ke paas jawab nahi hai; wo sirf kehta hai ki ye hone chahiye.
- 0 cups ka niyam bhi ek hi baar likha hai, isliye program ke `Sharbat` par bhi chalta hai.

> **Note:** Yahi template method hai: base class apni kism ke methods ko call karti hai.

## Hal tak pahuncho

### Example 1: ek stall jo nimbu paani bhi rakhta hai

`LemonWater` ke jawab `squeeze-1` aur `salt-1` hain. 1 cup ke liye base class `boil-1` likhti hai, brew poochhti hai, `pour-1` likhti hai aur finish poochhti hai. List `boil-1 squeeze-1 pour-1 salt-1` hai.

**Kyun ye example?** Naye drink ko do chhote methods lage aur `Drink` mein kuch nahi badla.

### Brute force

Har drink ko apna poora `prepare` do. Aaj chal jaata hai. Jab stall glass dhone ka step jodta hai to har class kholni padti hai, aur ek class chhoot jaati hai.

### Optimal

Jo hissa same rehta hai wo base class mein hai, aur jo alag hai wo kism mein. Java mein `prepare` `final` hai aur C++ mein `virtual` nahi, isliye koi galti se kram nahi badal sakta. Har call mein nayi list banti hai, isliye call karne wala uske saath jo chahe kare.

```text
            Drink  «abstract»
            prepare(cups)      the fixed order
            brew(cups)         open
            finish(cups)       open
           ^      ^       ^
           |      |       |
         Tea   Coffee   Sharbat (the program's)
```

## Code likho

Ek `Drink` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a drink hai aur extra space O(1) hai.

Aam galti: `prepare` ke andar poochhna ki ye kaun si kism hai. `Tea` aur `Coffee` par sahi hai, aur bahar se aaya pehla drink apne steps kho deta hai.

**Kram ek baar base class mein likho, aur sirf wahi khula chhodo jo sach mein alag hai.**
