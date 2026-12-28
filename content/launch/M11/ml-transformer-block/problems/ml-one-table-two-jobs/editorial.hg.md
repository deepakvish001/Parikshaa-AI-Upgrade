## Samasya

**Aisi word table ka loss aur gradient nikaalo jo shabd uthane aur unhe score dene, dono ke kaam aati hai.**

```text
Input   Output
1       0.861995
3 2 1   0.266956 -0.422319
1 0     0.155362 0.000000
0 1     -0.577681 0.000000
1 1
1 0
0 1
0
2
```

Row 0 ko ant ke kaam se 0.422319 aur shuru ke kaam se (-0.155362, -0.422319) milta hai, kul (0.266956, -0.422319).

## Samasya samjho

- `ids` batata hai ki shuru ka kaam kaunsi rows leta hai; ant ka kaam har row leta hai.
- Jo shabd kabhi padha nahi gaya, use bhi gradient milta hai.
- `n` poore loss ko divide karta hai, isliye dono hisson ko bhi.

> **Note:** Table saanjhi karne se V guna d parameters bachte hain, chhote model ka aksar bada hissa. Isse kam aane wale shabd bhi har jagah seekhte hain, ant ke kaam se.

## Hal tak pahuncho

### Example 1: do baar padha gaya shabd

Maan lo jagah 0 aur 2 dono shabd 7 padhti hain, aur shuru ka kaam unhe (0.1, 0) aur (0.3, -0.2) bhejta hai. Row 7 mein (0.4, -0.2) judna chahiye. Uske upar ant ka kaam apni row jodta hai.

**Kyun ye example?** Isme dono jod dikhte hain: ek shabd ki sab jagahon ka, aur do kaamon ka.

### Brute force

Table ka ek number badlo aur poora loss phir se nikaalo. 30,000 numbers aur 2,000 jagahon par ye bahut dheema hai, par jaanchne ke liye badhiya hai.

### Optimal

h, scores aur chances nikaalo, sabse bada score pehle ghata kar. Scores ka error G = (p - one-hot) / n hai. Scores h guna E transpose hain, isliye ant ke kaam ko G transpose guna h milta hai. h ka error G E hai, aur A se pehle wo G E guna A transpose hai; uski har row apne shabd ki row mein aise judti hai ki dohrav bhi gine jaayein.

## Code likho

Input padho, `table_gradient` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n V d + n d^2) hai aur extra space O(n V + V d) hai.

Aam galti: `grad[ids] += part` likhna. NumPy rows ek baar padhta hai, jodta hai aur wapas likhta hai, isliye dohraye shabd ka sirf aakhri hissa bachta hai.

**Jab ek number do jagah kaam aaye, uske gradients judte hain.**
