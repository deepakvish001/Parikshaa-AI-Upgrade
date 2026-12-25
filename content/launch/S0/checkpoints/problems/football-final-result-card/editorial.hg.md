## Samasya

**Football result card print karo: ek score line aur total goals.**

```text
Input             Output
Lions Hawks 2 1   Lions 2 - 1 Hawks
                  Total goals: 3
```

Lions ne 2 aur Hawks ne 1 goal kiya. Line 1 har team ko uske goals ke paas rakhti hai. Line 2 me 2 aur 1 jodkar 3 aata hai.

## Samasya samjho

- Input me pehle dono naam aate hain, phir dono goals.
- Line 1 me naam dono siron par hain.
- Line 2 goals ka jod hai.

> **Note:** Output ka kram input ke kram jaisa nahi hai.

## Hal tak pahuncho

### Example 1: ek kaante ka match

Maan lo input `Falcons Eagles 3 3` hai. Line 1 `Falcons 3 - 3 Eagles` hai. Total 3 plus 3 yaani 6, to line 2 `Total goals: 6` hai.

**Kyun ye example?** Draw se dikhta hai ki dono goal numbers same ho sakte hain, aur format nahi badalta.

### Brute force

Pehli line ke tukde list me rakho aur space se jodo, aur total ke liye goals ek ek karke gino. Ye chalta hai par seedha print chhota hai.

### Optimal

Pehle `x + y` se total nikaalo. Phir line 1 output format ke kram me print karo: pehla naam, uske goals, dono taraf space wala hyphen, doosre goals aur doosra naam. Phir nayi line par label aur total print karo. Input aur output ka kram alag hai, to output format follow karo.

## Code likho

Input pehle se padha hua hai. Baaki program comment ki jagah likho.

[[code-tabs]]

## Jaancho aur seekho

[[visual:football-final-result-card-run]]

Time complexity O(1) hai aur extra space O(1) hai.

Aam galti: values ko input ke kram me hi print kar dena. Tab dono naam saath aa jaate hain, jo card nahi hai.

**Output format follow karo, input ka kram nahi.**
