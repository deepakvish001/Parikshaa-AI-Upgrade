## Samasya

**Type kiye gaye wazan kaise jodein aur jo number nahi unhe kaise ginein?**

```text
Input           Output
1               65.00 1
4
25 30 five 10
```

25, 30 aur 10 number hain aur inka jod 65 hai. five shabd computer ke liye number nahi, to kharaab ginti 1 hai.

## Samasya samjho

- Har entry text hai, sahi wali bhi.
- Sahi entry fraction ya negative ho sakti hai.
- Kharaab entry kuch nahi jodti aur gini jaati hai.

> **Note:** `12kg` kaam ki lagti hai, par matlab ka andaaza lagana hamara kaam nahi.

## Hal tak pahuncho

### Example 1: teen entries mein ek typing galti

`3.5`, `4kg`, `-1` lo. Badalne par 3.5, `NaN` aur -1 milta hai. Jod `NaN` ko chhod deta hai, to 2.5 aata hai. Ek value missing hai, yaani ek entry kharaab thi.

**Kyun ye example?** isme fraction, negative number aur digit wali kharaab entry teeno hain.

### Brute force

Har entry ki shakal ek pattern se check karo, phir sahi walon ko badal kar jodo. Chalta hai, par sign aur dot ke liye pattern sahi banana padta hai.

### Optimal

`pd.to_numeric(weights, errors="coerce")` poori Series badalta hai aur jahan text number nahi wahan error dene ke bajay `NaN` rakhta hai. `sum` `NaN` ko khud chhod deta hai, aur `isna().sum()` kharaab entries ginta hai. Khaali register 0 aur 0 deta hai.

## Code likho

Input padho, `total_weight` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: sirf `isdigit` wali entries rakhna, jisse fraction aur negative kho jaate hain; ya kharaab text se digits nikaalna.

**Pehle coerce karo, phir gino ki kya missing bana.**
