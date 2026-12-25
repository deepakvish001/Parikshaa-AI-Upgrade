## Samasya

**Labelled tree ke har vertex ke liye batao ki tree ki symmetry use kitne vertices par le ja sakti hai.**

```text
Input         Output
6             1 2 2 2 2 1
7 3 3 2 2 9
1 2
1 3
2 4
3 5
1 6
```

2 aur 3 se jaane wali do arms copy hain, to unke vertices pairs banate hain. Centre 1 aur akela model 9 apni jagah rehte hain.

## Samasya samjho

- Symmetry links aur models dono ko wahi rakhti hai.
- Ginti me satellite khud bhi hai, to jawab kam se kam 1 hai.
- Twins hone me satellite numbers ka koi role nahi.

> **Note:** Tree ki har symmetry uske centre ko wahin rakhti hai. Isliye centre par root karne ke baad symmetry sirf barabar sibling subtrees ko aapas me badal sakti hai, level by level.

## Hal tak pahuncho

### Example 1: alag parents ke neeche barabar leaves

Ek root lo jiske do bachchon ke models 2 aur 3 hain, aur dono ke neeche model 4 ka ek leaf. Dono leaves ka shape ek hai, par unke parents twins nahi, to har leaf apni class me akela hai.

**Kyun ye example?** Isse dikhta hai ki sirf subtree ka shape kaafi nahi.

### Brute force

Har root se tree ka canonical form likho aur forms milao. Ye quadratic hai, 40000 ke liye bahut slow.

### Optimal

Leaves ko parat dar parat hata kar centre dhoondo. Do centre hon to unke beech apne alag model wala naya vertex rakho. Leaves se upar har pair (model, sorted child numbers) ko ek number do. Phir root se neeche har pair (parent ki class, subtree number) ko number do. Ek class wale vertices hi twins hain, to class sizes gin lo.

## Code likho

Input padho, `twins` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:satellites-that-cannot-be-told-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: satellite 1 par root karna, ya sirf subtree number se group banana.

**Shape numbers tree me upar jaate hain, symmetry classes neeche aati hain.**
