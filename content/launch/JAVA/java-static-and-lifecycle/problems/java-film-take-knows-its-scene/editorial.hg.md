## Samasya

**Kaunsi class se take hamesha apne scene ka latest title aur take count dikhata hai?**

```text
Input       Output
2 6         mela-1/2
mela mela   no
S 1         yes
S 2
S 1
P 1
C 1 2
C 1 3
```

Scene 1 ke do takes hain, isliye pehla `mela-1/2` padha jaata hai. Doosra take scene 2 ka hai, teesra scene 1 ka.

## Samasya samjho

- Take ka number kabhi nahi badalta, par title aur total badalte hain.
- Same title hone se do scenes ek nahi ho jaate.

> **Note:** `scene.new Take()` naye take ko usi ek scene se baandh deta hai.

## Hal tak pahuncho

### Example 1: do takes ke baad ek rename

`dhol` naam ka scene banao aur do takes shoot karo. Pehle ka slate `dhol-1/2` hai. Scene ka naam `tasha` kar do. Takes ke andar kuch nahi chhua, phir bhi pehla slate ab `tasha-1/2` hai, kyunki title poochhte waqt scene se padha jaata hai.

**Kyun ye example?** take mein sirf number rakha hai, isliye update karne ko kuch purana nahi hai.

### Brute force

Har take ko title aur total ki apni copy do, aur har badlaav ke baad saare takes par ghumo. Hazaaron takes mein ye slow hai aur bhoolna aasaan hai.

### Optimal

`Take` ko `Scene` ke andar bina `static` ke declare karo. Java har take se uske scene tak ek chhupa reference rakhta hai. `Scene` mein `title` aur `total` hain; `Take` ka constructor `total` badhata hai aur use apna number rakhta hai. `Scene.this` outer object ka naam hai, isliye do takes ek scene ke tab hain jab ye references barabar hon.

## Code likho

Ek `Scene` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(takes) hai.

Aam galti: counter ko `static` bana dena, jisse har scene ki alag ginti ke bajay poore set ki ek hi ginti ban jaati hai.

**Inner object mein sirf wahi rakho jo uska apna hai.**
