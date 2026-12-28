## Problem

**Mix several ready models for households in new villages, when most models remember the villages they were trained on.**

```text
Input                        Output
1                            44.4383 35.5768 46.6869 36.9227 55.8439 45.3929 67.4089 47.6997
15 1 8 4 16 8
0 1 0 0 0 0 1 0
0 1 0 0 0 0 1 0
0 1 0 0 0 0 1 0
0 0 0 0 1 0 1 0
1 40.3 48.8 42.0 42.4 47.9
2 48.3 45.9 45.7 53.1 42.6
3 40.1 38.4 40.3 45.0 33.5
4 42.5 42.4 49.1 46.8 47.8
5 42.5 39.4 38.0 40.5 42.8
6 47.6 45.9 51.1 43.9 52.4
7 45.8 50.4 45.7 42.6 45.2
8 34.0 31.6 32.5 26.5 26.9
1 52.9 57.3 46.2 51.8 60.3
5 49.4 48.8 49.9 51.9 50.3
5 36.6 36.7 34.3 37.1 36.7
5 41.0 42.1 38.5 34.3 42.0
5 40.0 42.7 37.7 40.4 42.3
1 54.1 58.4 50.7 51.6 59.3
8 48.3 46.3 53.7 50.6 40.7
4 46.9 51.6 47.4 43.4 53.8
9 48.1 39.1 46.0 36.2
10 33.6 38.1 36.0 40.7
11 50.4 45.2 44.0 38.3
12 39.9 38.0 31.0 43.3
13 57.1 56.4 54.4 51.1
14 46.2 43.8 45.7 52.5
15 69.8 65.2 67.4 60.7
16 47.3 42.9 53.3 55.6
```

The mix has a score under 2.8 because the model that remembers its villages gets nearly no weight.

## Understand The Problem

- `trained` tells, for each model, which old rows are a fair test of it.
- A new village is new for every model, so only the fair rows count.
- A constant lean can be measured and taken away.

> **Note:** The models that remember are wrong in the same direction in a new village, because they learnt from the same rows. That is why a plain mean does not wash their mistakes out.

## Coming Up With The Solution

### Example 1: two models, two villages

Model A has error 1 in a village it knows and 7 in one it never saw. Model B has 4 in both. With two equally large villages A has mean squared error 25 and B 16; if nine of ten rows are from known villages A has 5.8 and looks best. On fair rows A has 49 and B 16. The weights 1/49 squared and 1/16 squared give A about 10 percent of the voice.

**Why this example?** It shows that the share of known villages decides who looks good, although nothing about the models changed.

### Brute force

Find the three models with the smallest error on fair rows, take away their lean and average them. That already reaches the bar.

### Optimal

Make a table that is true where the model had not seen the row's village. With it, one array operation gives every model's lean and another its mean squared error. Independent mistakes are best mixed with weights of one over the squared error. Here the remembering models also share their mistakes, so punish them harder: one over that value squared. A model that has seen every village has no fair row and gets weight 0.

## Writing The Solution

Read the input, call `blend_for_new_villages`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((n + m) k) and the extra space is O(n k).

Common mistake: Fitting the weights by least squares on all old rows. The fit is excellent there and hands the lead to the models that remember.

**Test a model the way it will be used: on groups it has never met.**
