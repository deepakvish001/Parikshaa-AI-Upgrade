## Samasya

**Dibbe ko sabse kam rolls me `S` se `T` le jao, ant me lid upar ho aur wo kabhi zameen ki taraf na ho.**

```text
Input   Output
2 2     3
ST
..
```

Ek baar right jaane par T par lid side me hota hai. Neeche, right, upar wale teen rolls lid ko zameen se door rakhte hain aur T par upar le aate hain.

## Samasya samjho

- Sirf T pahunchna kaafi nahi, lid upar hona chahiye.
- Roll ki disha se side wala lid apni jagah rehta hai.
- Squares doosre lid side ke saath dobara use ho sakte hain.

> **Note:** Seedha chhota raasta aksar allowed nahi hota, to dibbe ko ghoomkar aana padta hai.

## Hal tak pahuncho

### Example 1: ek row kaafi nahi

2 rows aur 3 columns ke floor par right roll karo: lid right ki taraf. Neeche roll karo: abhi bhi right. Left roll karo: wapas upar. Ab dibba shuruaat se ek row neeche hai, lid upar.

**Kyun ye example?** Isme teeno tarah ke rolls dikhte hain: side par jaana, side rakhna, aur wapas upar.

### Brute force

Saari states par tab tak chalo jab tak koi count na ghate. 40000 squares ke floor par sainkdon sweeps lagte hain.

### Optimal

State square aur lid ki side hai: up, north, east, south ya west. Direction d ka roll upar wale lid ko side d par bhejta hai, side d wale lid ke liye mana hai, ulti side wale ko upar laata hai, aur baaki ko waisa hi rakhta hai. Har roll ki cost 1 hai, to breadth-first search sabse kam rolls deti hai.

## Code likho

Input padho, `fewestRolls` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:roll-the-treasure-box-lid-up-run]]

Time complexity O(r · c) hai aur extra space O(r · c) hai.

Aam galti: side wale lid ke saath T ko maan lena, ya har square ka ek hi visited flag rakhna.

**Ghoomne wali cheezein apni orientation state me jodti hain.**
