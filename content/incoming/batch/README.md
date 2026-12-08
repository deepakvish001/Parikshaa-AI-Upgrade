# Content batch runs

This folder holds the runs of `scripts/content-batch.mjs` (docs/learn/launch/CONTENT-PROMPTS.md, Hissa C, "Batch se
chalana"). Each run is `<run>/`: the requests and manifest from `plan`, the replies, report, state and `delivery/` from
`fetch`, and `check.json` and `report.md` from `check`. A fix round is `<run>-fix<N>/`; its files go into the first
run's `delivery/`.

Problems only (owner, 8 Dec 2026): P6 and P10 runs ask for the whole problem with a short `standard` editorial, and
each run's `editorial-pending.json` keeps the problems whose long editorial is still owed (written by `plan`, `submit`
and `fetch`). `node scripts/content-batch.mjs pending-editorials` lists them across runs, with the S0-S5 problems of
`content/launch` that are not `form: "long"`, by stage. The handoff row of such a run says "(problems only: long
editorials owed)", so the count survives this folder.

Only this README is in git (`.gitignore`): runs hold the model's replies and the run's settings. Nothing here is live
content: a delivery goes into `content/launch/` only through Hissa C's gates and import commands, after review.

Because runs and the ledger (`.content-batch/`) stay on this machine, `submit` and `fetch` print a `handoff` row (run,
job and selection, batch id, money; no model name): put it in `docs/LEARN-HANDOFF.md`. A new session gets a run back
with `plan` (same selection and `--name`) and `recover <run> --batch <id>`, and the spend with `ledger --add-spent`.
