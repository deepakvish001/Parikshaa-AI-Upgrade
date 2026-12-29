## Samasya

**Devices ko sirf unke apne roles do, aur panel ko sirf `Switchable` chahiye ho.**

```text
Input          Output
9              1
light hall     2
plug radio     on
attach hall    ok
attach radio   40
press 1        on
dim hall 40    2
read hall
press 2
alloff
```

Light aur plug ko button 1 aur 2 milte hain. Ant mein dono on hain, isliye `allOff` 2 devices off karta hai.

## Samasya samjho

- On-off hone wala thermometer galat vaada hai, chahe uska switch kuch na kare.
- Panel ek hi role istemal karta hai. Light ka level aur thermometer ki degrees uska kaam nahi hain.
- Program ke `Fan` ne `Device` ka naam bhi nahi suna, phir bhi fit hota hai, kyunki wo role nibhata hai.

> **Note:** Interface kitna chauda ho, ye istemal karne wala tay karta hai: jo ek user saath mein call karta hai, use saath rakho.

## Hal tak pahuncho

### Example 1: ek fan aur ek lamp wala kamra

Fan ko button 1 milta hai aur light ko button 2. Light haath se 25 par dim hoti hai. 2 dabane par wo on milti hai aur off ho jaati hai. Phir dabane par on hoti hai, aur `read` phir 25 deta hai. Fan par koi call nahi aayi.

**Kyun ye example?** 25 mein panel ka koi haath nahi. Use light akele yaad rakhti hai.

### Brute force

Ek `Device` class jo sab kar sakti hai, aur panel jo sirf uske bachche leta hai. Tab tak chalta hai jab tak koi apna device na laaye. Phir ya to panel badalna padta hai, ya device ko dikhaawa karna padta hai.

### Optimal

Teen interface. `Thermometer` ek leta hai, `Plug` ek, aur `DimLight` saare. Panel `Switchable` ki list rakhta hai aur kuch karne se pehle `isOn()` poochta hai. Isliye do button wala device ek hi baar gina jaata hai, kyunki doosre button par wo pehle se off hota hai.

```text
 «interface»    «interface»         «interface»
  Readable      Switchable <------- SwitchPanel
  read          turnOn, turnOff 0..* attach, press, allOff
   ^   ^        isOn
   |   |         ^   ^   ^          «interface»
   |   |         |   |   |           Dimmable
   |   |         |   |   |           setLevel
   |   |         |   |   |             ^
   |   |        Plug | Fan (program's) |
   |   +---------- DimLight -----------+
 Thermometer
```

## Code likho

Ek `SwitchPanel` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a press, O(b) for all off hai aur extra space O(b) hai.

Aam galti: Panel mein har button ka on ya off rakhna. Jaise hi koi deewar ka switch dabata hai, panel aur device alag baat bolte hain.

**Wahi sabse chhota role maango jisse tumhara kaam ho jaaye, aur haalat ko uske maalik ke paas rehne do.**
