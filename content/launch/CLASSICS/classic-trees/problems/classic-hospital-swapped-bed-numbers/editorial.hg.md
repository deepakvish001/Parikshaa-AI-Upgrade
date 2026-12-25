## Samasya

**Search tree ke do numbers aapas me badal gaye. Unhe wapas rakho.**

```text
Input   Output
4       2 3
2 2 3
1 0 4
4 0 0
3 0 0
```

Kram me padhne par 1, 3, 2, 4 milta hai. Ek hi girawat hai, 3 se 2, to yahi do wapas badle jaate hain.

## Samasya samjho

- Sirf numbers hilte hain. Links waise hi rehte hain.
- Node apne parent ke saath theek dikh kar bhi upar ki limit tod sakta hai.
- Do badle hue numbers inorder list me ek ya do girawat banate hain.

> **Note:** Sirf parent aur child dekhna kaafi nahi, galti dada node ke saath bhi ho sakti hai.

## Hal tak pahuncho

### Example 1: do girawat

Sahi list 1, 2, 3, 4, 5, 6 hai. 2 aur 5 badlo to 1, 5, 3, 4, 2, 6 banta hai. Pehli girawat 5 se 3 hai, aur uska pehla number 5 galat hai. Doosri girawat 4 se 2 hai, aur uska baad wala 2 galat hai. 5 aur 2 badlo.

**Kyun ye example?** Door wale numbers do girawat dete hain, aur har girawat me ek hi galat number hota hai.

### Brute force

Har jodi badal kar dekho ki list badhti hui hai ya nahi. Ye karib n³ / 2 steps hain, 30000 nodes ke liye namumkin.

### Optimal

Search tree ka inorder badhte numbers deta hai. Chalte hue pichhla node rakho. Jab current number pichhle se chhota ho, girawat hai. Pehli girawat par pichhla node yaad rakho. Har girawat par current node yaad rakho. Ant me un dono nodes ke numbers badal do. Ek hi girawat ho to uske dono padosi chune jaate hain, jo sahi hai. Stack deep recursion se bachata hai. Interviewer phir O(1) memory maang sakta hai, jo Morris traversal khaali right links udhaar lekar deta hai.

## Code likho

Input padho, `repairTree` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-hospital-swapped-bed-n-run]]

Time complexity O(n) hai aur extra space O(h), h is the height of the tree hai.

Aam galti: pehli girawat par ruk jaana. Tab door wale numbers galat theek hote hain.

**Search tree ke sawaal ko sorted list ka sawaal bana do.**
