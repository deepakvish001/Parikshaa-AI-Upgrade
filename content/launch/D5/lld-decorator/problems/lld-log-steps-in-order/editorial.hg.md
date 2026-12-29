## Samasya

**Steps ki list se logs ki chain banao jo list ke kram mein kaam kare.**

```text
Input                   Output
6                       shop:door-open
skip debug              -
tag shop                shop:door-shut
build main
write main door-open
write main debug-door
write main door-shut
```

Text ko pehle skip milta hai, isliye `debug-door` wahin ruk jaata hai. Baaki tag tak aur phir screen tak jaate hain.

## Samasya samjho

- Step ek recipe hai. Wo har baar naya log banata hai, isliye har bane log ke apne numbers hain.
- Log sirf agle ko jaanta hai. Wo nahi jaanta ki aage screen hai ya koi aur step.
- `Numbered` wahi ginta hai jo us tak pahunche: usse pehle wala skip gap nahi chhodta, baad wala chhodta hai.

> **Note:** Yahan text andar jaate waqt badalta hai, isliye sabse bahar wala wrapper pehle kaam karta hai. Jo wrappers wapas aate jawab ko badalte hain unme sabse andar wala pehle karta hai.

## Hal tak pahuncho

### Example 1: number aur tag do kram mein

Text `ok` hai. Pehle number, phir tag ho to screen ko `x:1.ok` milta hai. Iske liye screen ko pehle tag lapetta hai aur uske baad number. Ulta karo to `1.x:ok` milta hai.

**Kyun ye example?** Do steps se hi dikh jaata hai ki lapetne ka kram list ka ulta kram hai.

### Brute force

Ek write method jisme har kism ke step ki ek branch ho. Use har kism pata honi chahiye, har log aur har jagah ke numbers rakhne padte hain, aur program ke `Twice` ke liye branch hai hi nahi.

### Optimal

Chaar chhote logs, aur ek plan jo steps rakhta hai. `build` screen se shuru hota hai aur aakhri step se pehle tak jaata hai. Kram sirf ek jagah pata hai; logs ko nahi.

```text
          «interface»
              Log <-----------------------------+
          write(text)                           |
   ^      ^       ^        ^        ^      ^    | next (1)
   |      |       |        |        |      |    |
 Screen Tagged Numbered  Short  Skipping Twice  |
          |       |        |        |      |    |
          +-------+--------+--------+------+----+
 LogPlan ----> steps: each makes one Log around the next
 add(step), build(screen)
 Screen and Twice belong to the program
```

## Code likho

Ek `LogPlan` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(s) for a text or a build, s steps hai aur extra space O(s) for a log hai.

Aam galti: Plan ki apni list par `reverse` call karna. Pehla build sahi hota hai aur doosra ulta.

**Jo sabse ant mein lapeta gaya, usse sabse pehle poochha jaata hai.**
