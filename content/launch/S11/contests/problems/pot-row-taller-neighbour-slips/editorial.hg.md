## Samasya

**n matkon ki wo lines gino jo padhi ja sakne wali parchiyon se milti hain.**

```text
Input     Output
4         8
1 1 1 0
```

Parchiyan 1, 1, 1, 0 majboor karti hain ki heights sabse uunche matke tak badhen aur phir ghaten. Baaki teen matke ek-ek taraf chunte hain, to 8 lines hain.

## Samasya samjho

- Parchi sirf bilkul bagal wale uunche padosi ginti hai.
- `-1` matlab koi bhi parchi.
- Line ke kinare wale ka ek hi padosi hai, to uski parchi kabhi 2 nahi hoti.

> **Note:** Left se right banaane par aage ke padosi pata nahi hote. Height ke kram me banaane par pata hote hain.

## Hal tak pahuncho

### Example 1: teen matke

3 matke lo jinki parchiyan 2, 0, 0 hain. Matka 1 pehle ek block banta hai jise do uunche matke milne hain. Phir matka 2 uski ek taraf judta hai ya naya block banata hai; parchi 0 hai to koi khuli taraf nahi, isliye wo blocks jodta hai ya kinare par baithta hai. Aakhir me sirf line 2, 1, 3 aur uska ulta 3, 1, 2 bachte hain, to jawab 2.

**Kyun ye example?** Isse dikhta hai ki naye matke ki khuli taraf hi uske uunche padosi banengi.

### Brute force

Saari n! lines aazmao. n = 1500 par ye nahi chalega.

### Optimal

Matke chhote se uunche rakho. Rakhe matke line ke kram me blocks banate hain. Naye matke ki har taraf teen me se ek hai: chhote block ko chhuti hai, uunche matke ke liye khuli hai, ya line ka kinara hai. To parchi khuli taraf ki ginti hai. State: blocks ki ginti aur use hue kinare. Parchi 2 allowed gap me naya block kholti hai. Parchi 1 kisi block ki khuli taraf chipakti hai, ya kinare par naya block shuru karti hai. Parchi 0 do padosi blocks jodti hai, ya kinare par block band karti hai. Jawab: ek block jiske dono kinare use hue.

## Code likho

Input padho, `countRows` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:pot-row-taller-neighbour-slips-run]]

Time complexity O(n²) hai aur extra space O(n) hai.

Aam galti: bhool jaana ki kinare wale block ke bahar koi gap nahi bachta.

**Value ke kram me banao, aur har nayi value se sirf wahi tay karao jo abhi pata ho sakta hai.**
