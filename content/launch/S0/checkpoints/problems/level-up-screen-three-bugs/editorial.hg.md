## Samasya

**Level up screen dikhane wale program ke teen bugs theek karo.**

```text
Input    Output
Ravi 4   Player: Ravi
         Level: 4
         Next level: 5
```

Ravi ne level 4 poora kiya. Screen uska naam, level 4 aur agla level 5 dikhata hai, aur koi line nahi.

## Samasya samjho

- Input me naam aur phir poora kiya level hai.
- Screen par theek teen lines hain.
- Teesra number doosre se ek zyada hai.

> **Note:** Upar wali extra line bhi galti hai, kyunki har print hua character check hota hai.

## Hal tak pahuncho

### Example 1: Tara ka screen

Maan lo input `Tara 12` hai. Sahi screen `Player: Tara`, `Level: 12` aur `Next level: 13` hai. Buggy program pehle DEBUG line print karta hai, Levl likhta hai aur agla level 12 dikhata hai.

**Kyun ye example?** Ek hi run me teeno bugs dikh jaate hain, to unhe ek ek karke theek kar sakte ho.

### Brute force

Starter chhodkar output format se teeno lines dobara likho. Itne chhote program me ye chal jaata hai, par asli kaam me galtiyan dhoondne se zyada seekhte ho.

### Optimal

Output aur format ko saath saath padho. Pehle DEBUG print karne wali line hatao, kyunki wo screen ka hissa nahi. Phir doosre label ki spelling `Level:` karo. Aakhir me agla level `level + 1` banao aur use print karo. Har badlav ke baad sample dobara chalao.

## Code likho

Input pehle se padha hua hai. Baaki program comment ki jagah likho.

[[code-tabs]]

## Jaancho aur seekho

[[visual:level-up-screen-three-bugs-run]]

Time complexity O(1) hai aur extra space O(1) hai.

Aam galti: sirf dikhne wale do words theek karna aur number waisa hi chhod dena. Labels ke saath values bhi check karo.

**Apne output ko expected output se line by line milao.**
