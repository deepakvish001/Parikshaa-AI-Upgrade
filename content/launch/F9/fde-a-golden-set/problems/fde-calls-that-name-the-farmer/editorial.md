## Problem

**Replace names, villages and long numbers in a question and leave every other letter alone.**

```text
Input
1
{"name": "Mina Devi", "village": "Pipli", "text": "I am Mina Devi from Pipli, call me on 5550120034. Why do cotton leaves curl?"}

Output
"I am [name] [name] from [village], call me on [number]. Why do cotton leaves curl?"
```

Mina and Devi are two words of the name, so there are two `[name]`. Pipli loses only its letters, not its comma, and the ten digits become `[number]`.

## Understand The Problem

- `name` may have several words, and any of them alone can point to the farmer.
- `null` means that there is nothing to compare with.
- Short numbers such as doses and prices are part of the question and stay.

> **Note:** This takes out what the call record knows. A neighbour's name in the text would stay, so a person still reads the file before it leaves.

## Coming Up With The Solution

### Example 1: a farmer called Hari from Kheda

In "Hari, 9 acre at kheda." the first middle is Hari and gives "[name],". The words 9, acre and at stay. The last middle is kheda, equal to the village in small letters, and gives "[village].".

**Why this example?** It shows a mark that stays, a short number that stays and a difference in capitals.

### Brute force

Find the middle of each word by walking inwards from both ends, then test it against each thing on a list. It costs the same and only has more lines.

### Optimal

Put the words of the name into a set in small letters. Split the text at spaces. For each word strip the marks, test the middle against the rules in their order, and place the new word between the marks that were there. Join everything with spaces.

## Writing The Solution

Read the input, call `take_out`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(length) per case and the extra space is O(length).

Common mistake: A search and replace over the whole text. The farmer Ram then turns gram into g[name], and the question about a crop is spoiled.

**Personal data is taken out word by word, not letter by letter.**
