## Samasya

**Gino ki sadak kahan upar se neeche, neeche se upar, aur katori se gumbad hoti hai, aur sabse tez badlaav ki jagah batao.**

```text
Input                Output
1                    1 1 2 3 -2.000000000
7 2.0
10 14 20 20 12 8 9
```

Sabse tez badlaav reading 3 par −8 hai, jahan barabar step ke baad 8 ki dhalaan hai. `d` = 2 ke saath second slope −8/4 = −2 hai.

## Samasya samjho

- Barabar hissa apne aas paas ki crest ya dip ka hi hai; kitna bhi lamba ho, crest ek hi hai.
- Jawab ki jagah `h` par ginti hai, aur andar ki pehli reading 1 hai.
- `d` second slope ka size badalta hai, ginti kabhi nahi.

> **Note:** Saare signs whole numbers se aate hain, isliye 0 sach mein 0 hai. Float heights hoti to ek chhoti limit lagani padti.

## Hal tak pahuncho

### Example 1: chhoti sadak

Heights 3, 5, 6, 6, 4 aur `d` = 1. Steps: +2, +1, 0, −2. 0 hata kar: upar, upar, neeche, yaani ek crest. Second differences: −1, −1, −2. Sab negative, koi bend nahi, sabse bada jagah 3 par.

**Kyun ye example?** Crest ka top barabar hai, aur sadak ek sire se doosre tak ek hi gumbad hai.

### Brute force

Barabar padosi heights ko ek mein dabao aur har ek ko dono taraf se milao, phir chalte hue aakhri sign yaad rakho. Sahi hai, par ek baar mein ek reading.

### Optimal

`np.diff` steps deta hai, doosra `np.diff` unke badlaav. Dono se zeros hatao, phir har sign ko agle se milao. Sabse bada size absolute values ke `argmax` se aata hai, jo barabari par pehla deta hai.

## Code likho

Input padho, `road_shape` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Zeros ko rehne dena. Tab barabar top wali crest chhoot jaati hai, aur plus, zero, minus do bends gina jaata hai. Doosri galti `d` se sirf ek baar bhaag dena hai.

**Slope ka sign badla to choti ya gaddha; second slope ka sign badla to bend.**
